import { useState } from 'react';
import { Html } from '@react-three/drei';
import { useStore } from '../store';

export function MoodSlab({ onClose }: { onClose: () => void }) {
    const { addEntry } = useStore();
    const [mood, setMood] = useState('calm');
    const [note, setNote] = useState('');
    const [intensity, setIntensity] = useState(0.5);

    const handleSubmit = async () => {
        // Explicit 3D Cubic Distribution to ensure full coverage (Up, Down, Left, Right, Far, Near)
        const range = 20; // Increased range for more depth
        const pos_x = (Math.random() - 0.5) * range;
        const pos_y = (Math.random() - 0.5) * range;
        const pos_z = (Math.random() - 0.5) * range - 5; // Offset slightly back from creator

        await addEntry({
            mood_type: mood as any,
            note,
            intensity,
            pos_x,
            pos_y,
            pos_z,
            tags: []
        });
        onClose();
    };

    return (
        <Html center>
            <div style={{
                width: '320px',
                padding: '28px',
                background: 'rgba(5, 5, 20, 0.95)',
                backdropFilter: 'blur(30px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '24px',
                color: 'white',
                fontFamily: "'Outfit', sans-serif",
                userSelect: 'none',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
            }}>
                <h3 style={{ margin: '0 0 20px 0', fontSize: '1.4em', fontWeight: 300, letterSpacing: '2px' }}>MATERIALIZE</h3>

                <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontSize: '0.7em', marginBottom: '8px', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '1px' }}>Emotional State</label>
                    <select
                        value={mood}
                        onChange={(e) => setMood(e.target.value)}
                        style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '12px', borderRadius: '12px', outline: 'none', appearance: 'none' }}
                    >
                        {['calm', 'happy', 'focused', 'anxious', 'sad', 'angry', 'overwhelmed'].map(m => (
                            <option key={m} value={m} style={{ color: 'black' }}>{m.charAt(0).toUpperCase() + m.slice(1)}</option>
                        ))}
                    </select>
                </div>

                <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontSize: '0.7em', marginBottom: '8px', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '1px' }}>Intensity</label>
                    <input
                        type="range"
                        min="0" max="1" step="0.1"
                        value={intensity}
                        onChange={(e) => setIntensity(parseFloat(e.target.value))}
                        style={{ width: '100%', cursor: 'pointer', accentColor: '#fff' }}
                    />
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', fontSize: '0.7em', marginBottom: '8px', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '1px' }}>Inner Thoughts</label>
                    <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="What's floating in your mind?"
                        style={{ width: '100%', height: '80px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '12px', borderRadius: '12px', resize: 'none', outline: 'none', fontSize: '0.9em' }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end', alignItems: 'center' }}>
                    <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'white', opacity: 0.4, cursor: 'pointer', fontSize: '0.9em' }}>Cancel</button>
                    <button onClick={handleSubmit} style={{
                        background: 'white',
                        color: 'black',
                        border: 'none',
                        padding: '12px 24px',
                        borderRadius: '30px',
                        cursor: 'pointer',
                        fontWeight: 400,
                        fontSize: '0.9em',
                        transition: 'transform 0.2s'
                    }}>Materialize</button>
                </div>
            </div>
        </Html>
    );
}
