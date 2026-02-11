import { useEffect, useState, useRef } from 'react';
import { OrbitControls, Stars, Float, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../store';
import { MoodObject } from './MoodObject';
import { MoodSlab } from './MoodSlab';
import { MemoryPanel } from './MemoryPanel';

function AddMoodControl({ onClick }: { onClick: () => void }) {
    const meshRef = useRef<THREE.Mesh>(null);
    const [isHovered, setIsHovered] = useState(false);

    return (
        <group position={[0, -2.2, 4]}>
            <Float speed={4} rotationIntensity={1} floatIntensity={1}>
                <mesh
                    ref={meshRef}
                    onClick={onClick}
                    onPointerOver={() => { document.body.style.cursor = 'pointer'; setIsHovered(true); }}
                    onPointerOut={() => { document.body.style.cursor = 'default'; setIsHovered(false); }}
                    scale={isHovered ? 1.8 : 1.2}
                >
                    <icosahedronGeometry args={[0.4, 1]} />
                    <meshStandardMaterial
                        color={isHovered ? "#ffffff" : "#eeeeee"}
                        emissive="#ffffff"
                        emissiveIntensity={isHovered ? 20 : 5}
                        wireframe
                    />
                </mesh>
                <Text
                    position={[0, -0.8, 0]}
                    fontSize={isHovered ? 0.28 : 0.22}
                    color="white"
                    anchorX="center"
                    anchorY="middle"
                    fillOpacity={isHovered ? 1 : 0.7}
                    letterSpacing={0.1}
                >
                    MATERIALIZE MEMORY
                </Text>
                {/* Glow Layer */}
                <Text
                    position={[0, -0.8, -0.01]}
                    fontSize={isHovered ? 0.29 : 0.23}
                    color="white"
                    anchorX="center"
                    anchorY="middle"
                    fillOpacity={isHovered ? 0.4 : 0.15}
                    letterSpacing={0.1}
                >
                    MATERIALIZE MEMORY
                </Text>
            </Float>
        </group>
    );
}

export function UniverseScene() {
    const { entries, loadEntries, addingMode, setAddingMode, selectedEntryId, setSelectedEntryId } = useStore();

    useEffect(() => {
        loadEntries();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const selectedEntry = entries.find(e => e.id === selectedEntryId);

    return (
        <>
            <color attach="background" args={['#000005']} />
            <fog attach="fog" args={['#000005', 5, 40]} />
            <ambientLight intensity={0.6} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            <OrbitControls enablePan={false} maxDistance={20} minDistance={2} autoRotate={!addingMode} autoRotateSpeed={0.5} />

            {entries.map((entry) => (
                <MoodObject key={entry.id} entry={entry} onClick={() => setSelectedEntryId(entry.id)} />
            ))}

            {selectedEntry && (
                <MemoryPanel entry={selectedEntry} onClose={() => setSelectedEntryId(null)} />
            )}

            {entries.length === 0 && (
                <group position={[0, 2, -5]}>
                    <Text
                        fontSize={0.25}
                        color="white"
                        maxWidth={5}
                        textAlign="center"
                        anchorX="center"
                        anchorY="middle"
                        fillOpacity={0.4}
                        letterSpacing={0.2}
                    >
                        Your universe is empty. Materialize a memory to begin your journey.
                    </Text>
                    <Text
                        position={[0, 0, -0.01]}
                        fontSize={0.26}
                        color="white"
                        maxWidth={5}
                        textAlign="center"
                        anchorX="center"
                        anchorY="middle"
                        fillOpacity={0.1}
                        letterSpacing={0.2}
                    >
                        Your universe is empty. Materialize a memory to begin your journey.
                    </Text>
                </group>
            )}

            {/* Control to add mood - rendered near the center/focus */}
            <AddMoodControl onClick={() => setAddingMode(true)} />

            {/* Mood Slab */}
            {addingMode && (
                <MoodSlab
                    onClose={() => setAddingMode(false)}
                />
            )}
        </>
    );
}
