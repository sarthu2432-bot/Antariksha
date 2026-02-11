import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import type { MoodEntry } from '../store';

const colors = {
    calm: '#00ffff',
    happy: '#ffd700',
    focused: '#0000ff',
    anxious: '#e0b0ff',
    sad: '#4b0082',
    angry: '#ff4500',
    overwhelmed: '#ff00ff',
};

export function MoodObject({ entry, onClick }: { entry: MoodEntry; onClick: () => void }) {
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHover] = useState(false);
    const color = (colors as any)[entry.mood_type] || '#ffffff';

    useFrame((_state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.3;
            meshRef.current.rotation.z += delta * 0.1;
        }
    });

    return (
        <Float
            speed={2}
            rotationIntensity={0.5}
            floatIntensity={0.5}
            position={[entry.pos_x, entry.pos_y, entry.pos_z]}
        >
            <mesh
                ref={meshRef}
                onClick={onClick}
                onPointerOver={() => { document.body.style.cursor = 'pointer'; setHover(true); }}
                onPointerOut={() => { document.body.style.cursor = 'default'; setHover(false); }}
            >
                {/* Visual richness: Use octahedron based on intensity */}
                <octahedronGeometry args={[0.4 * (1 + entry.intensity), 1]} />
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={hovered ? 5 : 2}
                    roughness={0}
                    metalness={1}
                    wireframe
                />
            </mesh>

            {/* Subtle Aura */}
            <mesh scale={[1.4, 1.4, 1.4]}>
                <sphereGeometry args={[0.4 * (1 + entry.intensity), 16, 16]} />
                <meshBasicMaterial color={color} transparent opacity={0.05} depthWrite={false} />
            </mesh>

            {hovered && (
                <Html distanceFactor={10} position={[0, 1, 0]}>
                    <div style={{
                        background: 'rgba(5, 5, 20, 0.9)',
                        backdropFilter: 'blur(10px)',
                        color: 'white',
                        padding: '6px 16px',
                        borderRadius: '30px',
                        fontSize: '12px',
                        whiteSpace: 'nowrap',
                        fontFamily: "'Outfit', sans-serif",
                        letterSpacing: '3px',
                        border: `1px solid ${color}66`,
                        textTransform: 'uppercase'
                    }}>
                        {entry.mood_type}
                    </div>
                </Html>
            )}
        </Float>
    );
}
