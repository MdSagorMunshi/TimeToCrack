
/**
 * Checks if a password has been exposed in data breaches using the 
 * "Have I Been Pwned" k-Anonymity API (v3).
 * 
 * PRIVACY GUARANTEE:
 * 1. Password is hashed with SHA-1 client-side.
 * 2. Only the first 5 characters (prefix) of the hash are sent to the API.
 * 3. The API returns all hashes starting with that prefix (suffixes).
 * 4. We check locally if our full hash suffix is in that list.
 * 
 * The server NEVER sees the full password or full hash.
 */

export async function checkPasswordLeak(password: string): Promise<number> {
    if (!password) return 0;

    try {
        // 1. Hash with SHA-1
        const encoder = new TextEncoder();
        const data = encoder.encode(password);
        const buffer = await crypto.subtle.digest('SHA-1', data);

        // Convert buffer to Hex string (Uppercase required by API)
        const hashArray = Array.from(new Uint8Array(buffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();

        // 2. Split Prefix (5) and Suffix
        const prefix = hashHex.slice(0, 5);
        const suffix = hashHex.slice(5);

        // 3. Fetch from API
        const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
        if (!response.ok) {
            console.warn('Leak check API failed:', response.status);
            return 0; // Fail open (assume safe if API down to avoid fear mongering)
        }

        const text = await response.text();

        // 4. Parse response (Line format: SUFFIX:COUNT)
        // We look for our suffix in the response
        const lines = text.split('\n');
        for (const line of lines) {
            const [lineSuffix, count] = line.split(':');
            if (lineSuffix.trim() === suffix) {
                return parseInt(count, 10);
            }
        }

        return 0; // Not found
    } catch (error) {
        console.error('Error checking password leak:', error);
        return 0;
    }
}
