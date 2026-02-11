import { Html } from '@react-three/drei';
import type { MoodEntry } from '../store';

export function MemoryPanel({ entry, onClose }: { entry: MoodEntry; onClose: () => void }) {
    const colorMap = {
        calm: '#00ffff',
        happy: '#ffd700',
        focused: '#0000ff',
        anxious: '#e0b0ff',
        sad: '#4b0082',
        angry: '#ff4500',
        overwhelmed: '#ff00ff',
    };


    return (
        <group position={[0, 0, 0]}>
            <Html center scale={0.8}>
                <div style={{
                    width: 'min(400px, 90vw)',
                    padding: '32px',
                    background: 'rgba(5, 5, 15, 0.9)',
                    backdropFilter: 'blur(40px)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '24px',
                    color: 'white',
                    fontFamily: "'Outfit', sans-serif",
                    boxShadow: '0 30px 60px rgba(0,0,0,0.6)'
                }}>

                    <button
                        onClick={onClose}
                        style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', color: 'white', opacity: 0.3, cursor: 'pointer', fontSize: '1.2em' }}
                    >✕</button>

                    <div style={{ marginBottom: '24px' }}>
                        <span style={{
                            fontSize: '0.7em',
                            letterSpacing: '3px',
                            opacity: 0.5,
                            textTransform: 'uppercase',
                            color: (colorMap as any)[entry.mood_type] || '#fff',
                            textShadow: `0 0 10px ${(colorMap as any)[entry.mood_type] || '#fff'}88`
                        }}>
                            {entry.mood_type} • {Math.round(entry.intensity * 100)}% Intensity
                        </span>
                        <h2 style={{ margin: '8px 0 0 0', fontSize: '1.8em', fontWeight: 300, color: 'white' }}>
                            {new Date(entry.created_at || '').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </h2>
                    </div>

                    <div style={{
                        lineHeight: 1.8,
                        fontSize: '1em',
                        opacity: 0.8,
                        background: 'rgba(255,255,255,0.03)',
                        padding: '20px',
                        borderRadius: '16px',
                        marginBottom: '20px',
                        maxHeight: '200px',
                        overflowY: 'auto'
                    }}>
                        {entry.note || "No transcription for this moment..."}
                    </div>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {entry.tags?.map(tag => (
                            <span key={tag} style={{ fontSize: '0.7em', padding: '4px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>#{tag}</span>
                        ))}
                    </div>
                </div>
            </Html>
        </group>
    );
}
