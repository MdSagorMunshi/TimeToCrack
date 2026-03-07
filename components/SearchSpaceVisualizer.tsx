"use client";

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface SearchSpaceProps {
    combinations: bigint;
    entropy: number;
}

function ParticleSphere({ entropy }: { entropy: number }) {
    const pointsRef = useRef<THREE.Points>(null);

    // Calculate particle count based on entropy.
    // 0 entropy = 1 particle. 120 entropy = 50,000 particles (max for performance)
    const particleCount = useMemo(() => {
        if (entropy === 0) return 10;
        const count = Math.min(Math.floor(Math.pow(1.1, entropy) * 10), 15000);
        return Math.max(count, 10);
    }, [entropy]);

    // Generate random spherical positions
    const [positions, colors] = useMemo(() => {
        const pos = new Float32Array(particleCount * 3);
        const col = new Float32Array(particleCount * 3);
        const color = new THREE.Color();

        // Base color based on entropy strength
        const baseColor = entropy < 50 ? '#ef4444' : entropy < 80 ? '#eab308' : '#22d3ee';

        for (let i = 0; i < particleCount; i++) {
            // Random point on sphere
            const u = Math.random();
            const v = Math.random();
            const theta = u * 2.0 * Math.PI;
            const phi = Math.acos(2.0 * v - 1.0);
            
            // Radius expands with entropy to show "vastness"
            const r = 2 + (Math.random() * (entropy / 20));

            const sinPhi = Math.sin(phi);
            pos[i * 3] = r * sinPhi * Math.cos(theta);
            pos[i * 3 + 1] = r * sinPhi * Math.sin(theta);
            pos[i * 3 + 2] = r * Math.cos(phi);

            // Add some color variation
            color.set(baseColor);
            color.lerp(new THREE.Color('#ffffff'), Math.random() * 0.5);
            
            col[i * 3] = color.r;
            col[i * 3 + 1] = color.g;
            col[i * 3 + 2] = color.b;
        }
        return [pos, col];
    }, [particleCount, entropy]);

    useFrame((state) => {
        if (pointsRef.current) {
            // Slowly rotate the sphere
            pointsRef.current.rotation.x = state.clock.elapsedTime * 0.05;
            pointsRef.current.rotation.y = state.clock.elapsedTime * 0.1;
        }
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
                <bufferAttribute
                    attach="attributes-color"
                    args={[colors, 3]}
                />
            </bufferGeometry>
            {/* 
              When zooming out (high entropy), points get smaller. 
              We use sizeAttenuation=true to give depth.
            */}
            <pointsMaterial
                size={0.05}
                vertexColors
                transparent
                opacity={0.8}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
}

export default function SearchSpaceVisualizer({ combinations, entropy }: SearchSpaceProps) {
    if (combinations === 0n) return null;

    return (
        <div className="w-full flex flex-col mt-6 border border-white/10 rounded-xl overflow-hidden bg-black/50">
            <div className="p-4 border-b border-white/5 flex justify-between items-center bg-black/80 z-10">
                <div>
                     <h3 className="text-gray-400 font-mono text-xs tracking-wider font-bold">CRYPTOGRAPHIC SEARCH SPACE</h3>
                     <p className="text-[10px] text-gray-500 font-mono mt-1">
                        Visualizing the <span className="text-cyan-400">{combinations.toString().length > 5 ? Number(combinations).toExponential(2) : combinations.toString()}</span> combinations an attacker must search.
                     </p>
                </div>
            </div>
            {/* The 3D Canvas */}
            <div className="w-full h-64 relative cursor-move">
                 <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_50px_rgba(0,0,0,0.8)] z-10" />
                 <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
                    <ambientLight intensity={0.5} />
                    <ParticleSphere entropy={entropy} />
                    <OrbitControls 
                        enableZoom={false} 
                        enablePan={false} 
                        autoRotate={true}
                        autoRotateSpeed={0.5}
                    />
                </Canvas>
            </div>
        </div>
    );
}
