import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';

export default function UserNotRegisteredError() {
    const handleSignOut = () => {
        base44.auth.logout(window.location.origin + '/?signedOut=true');
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: '#080613',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
            padding: '2rem 1.25rem',
        }}>
            {/* Ambient background */}
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
                <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)', filter: 'blur(60px)' }} />
            </div>

            <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 440, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '2.2rem' }}
                >
                    <div style={{
                        width: 36, height: 36, borderRadius: '0.75rem',
                        background: 'linear-gradient(135deg, #8C5AFF, #5a2fd4)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 20px rgba(140,90,255,0.4)',
                    }}>
                        <span style={{ fontSize: '1rem', color: 'white', fontWeight: 800 }}>✦</span>
                    </div>
                    <span style={{ fontSize: '1.15rem', fontWeight: 800, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.92)', textTransform: 'uppercase' }}>
                        UNTANGLED
                    </span>
                </motion.div>

                {/* Message */}
                <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    style={{ textAlign: 'center', marginBottom: '2rem' }}
                >
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 52, height: 52,
                        borderRadius: '50%',
                        background: 'rgba(248,113,113,0.1)',
                        border: '1px solid rgba(248,113,113,0.2)',
                        marginBottom: '1.25rem',
                    }}>
                        <span style={{ fontSize: '1.4rem' }}>🔒</span>
                    </div>
                    <h2 style={{
                        fontSize: '1.35rem',
                        fontWeight: 700,
                        color: 'rgba(255,255,255,0.9)',
                        marginBottom: '0.6rem',
                        letterSpacing: '-0.01em',
                    }}>
                        Access Restricted
                    </h2>
                    <p style={{
                        fontSize: '0.9rem',
                        color: 'rgba(255,255,255,0.42)',
                        maxWidth: 340,
                        margin: '0 auto',
                        lineHeight: 1.6,
                    }}>
                        You are not registered to use this application. Try signing out and back in with the correct account, or contact the app administrator.
                    </p>
                </motion.div>

                {/* Action */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <button
                        onClick={handleSignOut}
                        style={{
                            padding: '0.7rem 1.5rem',
                            borderRadius: '0.75rem',
                            background: 'transparent',
                            border: '1px solid rgba(139,92,246,0.4)',
                            color: '#a78bfa',
                            fontWeight: 600,
                            fontSize: '0.88rem',
                            cursor: 'pointer',
                            transition: 'background 0.15s, transform 0.15s',
                            letterSpacing: '0.01em',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(139,92,246,0.1)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                        Sign Out
                    </button>
                </motion.div>
            </div>
        </div>
    );
}