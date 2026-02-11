import { useFrame } from '@react-three/fiber';
import { Float, Stars, Text, Html, OrbitControls } from '@react-three/drei';
import { useRef, useState } from 'react';
import { insforge } from '../insforge';
import { useStore } from '../store';
import * as THREE from 'three';

function Sigil({
    position,
    color,
    label,
    onClick,
}: {
    position: [number, number, number];
    color: string;
    label: string;
    onClick: () => void;
}) {
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHover] = useState(false);

    useFrame((_state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.5;
            meshRef.current.rotation.y += delta * 0.6;
            if (hovered) {
                meshRef.current.scale.lerp(new THREE.Vector3(1.5, 1.5, 1.5), 0.1);
            } else {
                meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
            }
        }
    });

    return (
        <group position={position}>
            <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                <mesh
                    ref={meshRef}
                    onPointerOver={() => { document.body.style.cursor = 'pointer'; setHover(true); }}
                    onPointerOut={() => { document.body.style.cursor = 'default'; setHover(false); }}
                    onClick={onClick}
                >
                    <icosahedronGeometry args={[1.2, 1]} />
                    <meshStandardMaterial
                        color={color}
                        emissive={color}
                        emissiveIntensity={hovered ? 4 : 1.5}
                        roughness={0.1}
                        metalness={1}
                        wireframe={true}
                    />
                </mesh>
                <Text
                    position={[0, -2.5, 0]}
                    fontSize={0.4}
                    color="white"
                    anchorX="center"
                    anchorY="middle"
                    fillOpacity={hovered ? 1 : 0.6}
                    letterSpacing={0.1}
                >
                    {label}
                </Text>
                <Text
                    position={[0, -2.5, -0.01]}
                    fontSize={0.41}
                    color="white"
                    anchorX="center"
                    anchorY="middle"
                    fillOpacity={hovered ? 0.4 : 0.1}
                    letterSpacing={0.1}
                >
                    {label}
                </Text>
            </Float>
        </group>
    );
}

export function AuthScene() {
    const { setAuthenticating } = useStore();

    const handleLogin = async (provider: 'google' | 'github') => {
        try {
            setAuthenticating(true);
            const { data, error } = await insforge.auth.signInWithOAuth({
                provider,
                redirectTo: window.location.origin,
                skipBrowserRedirect: false // Explicitly set to false to be sure
            });

            if (data?.url && !error) {
                window.location.href = data.url;
            }

            if (error) {
                console.error("Login redirect error", error);
                setAuthenticating(false);
                alert("Could not start login flow: " + error.message);
            }

            // Safety timeout: if we haven't redirected in 8 seconds, something is wrong
            setTimeout(() => {
                setAuthenticating(false);
            }, 8000);

        } catch (err) {
            console.error("Auth Exception", err);
            setAuthenticating(false);
        }
    };

    return (
        <>
            <color attach="background" args={['#050510']} />
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.5} />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            {/* Gateway Ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[8, 0.05, 16, 100]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
            </mesh>

            <Sigil
                position={[-3, 0, 0]}
                color="#ffcc00" // Warm radiant
                label="Google"
                onClick={() => handleLogin('google')}
            />

            <Sigil
                position={[3, 0, 0]}
                color="#88ccff" // Cool metallic
                label="GitHub"
                onClick={() => handleLogin('github')}
            />
            <Html position={[0, -5, 0]} center>
                <div style={{
                    color: 'white',
                    opacity: 0.9,
                    fontFamily: "'Outfit', sans-serif",
                    letterSpacing: '24px',
                    fontSize: '14px',
                    fontWeight: 100,
                    whiteSpace: 'nowrap',
                    textShadow: '0 0 20px rgba(255,255,255,1), 0 0 40px rgba(255,255,255,0.4)'
                }}>
                    A N T A R I K S H A
                </div>
            </Html>
        </>
    );
}
