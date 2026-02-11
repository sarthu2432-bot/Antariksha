import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { insforge } from './insforge';
import { useStore } from './store';
import { AuthScene } from './components/AuthScene';
import { UniverseScene } from './components/UniverseScene';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const { user, setUser, isAuthenticating } = useStore();
  const [loading, setLoading] = useState(true);

  const handleLogout = async () => {
    await insforge.auth.signOut();
    setUser(null);
    window.location.reload();
  };

  useEffect(() => {
    insforge.auth.getCurrentSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    }).catch(err => {
      console.error("Auth error", err);
      setLoading(false);
    });
  }, [setUser]);

  if (loading) return (
    <div style={{ width: '100vw', height: '100vh', background: '#050510', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' }}>
      <div style={{ textShadow: '0 0 10px rgba(255,255,255,0.7)' }}>LOADING UNIVERSE...</div>
    </div>
  );

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#050510' }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        {user ? <UniverseScene /> : <AuthScene />}
      </Canvas>

      {user && !isAuthenticating && (
        <>
          <div style={{
            position: 'absolute',
            top: '30px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(30px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '12px 60px',
            borderRadius: '100px',
            color: 'white',
            fontFamily: "'Outfit', sans-serif",
            fontSize: '13px',
            letterSpacing: '12px',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            opacity: 0.9,
            pointerEvents: 'none',
            zIndex: 100,
            boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
            textIndent: '12px',
            textShadow: '0 0 15px rgba(255,255,255,0.8), 0 0 30px rgba(255,255,255,0.4)'
          }}>
            Antariksha
          </div>

          <div
            onClick={handleLogout}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.background = 'rgba(255, 68, 68, 0.2)';
              e.currentTarget.style.boxShadow = '0 0 30px rgba(255, 68, 68, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
            }}
            style={{
              position: 'absolute',
              top: '30px',
              right: '30px',
              width: '80px',
              height: '80px',
              background: 'rgba(255, 255, 255, 0.03)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 68, 68, 0.3)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ff4444',
              fontFamily: "'Outfit', sans-serif",
              fontSize: '10px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              pointerEvents: 'auto',
              zIndex: 100,
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              textShadow: '0 0 8px rgba(255,68,68,0.6)'
            }}
          >
            Exit
          </div>
        </>
      )}

      <AnimatePresence>
        {isAuthenticating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(10, 10, 30, 0.8)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
              pointerEvents: 'none',
              color: 'white',
              fontFamily: 'sans-serif'
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2em', fontWeight: 200, letterSpacing: '8px', marginBottom: '20px', textShadow: '0 0 15px rgba(255,255,255,0.8)' }}>TUNNELING</div>
              <div style={{ fontSize: '0.8em', opacity: 0.5, textShadow: '0 0 5px rgba(255,255,255,0.3)' }}>Connecting to Cosmic Consciousness...</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
