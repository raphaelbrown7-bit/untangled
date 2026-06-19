import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '@/utils';
import { useNavigate } from 'react-router-dom';

export default function GracefulSignIn({ message, returnPath }) {
    const navigate = useNavigate();

    const handleSignIn = () => {
        base44.auth.redirectToLogin(returnPath || window.location.href);
    };

    const handleExplore = () => {
        navigate('/Learn');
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
            {/* Star field */}
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
                {Array.from({ length: 40 }).map((_, i) => (
                    <div key={i} style={{
                        position: 'absolute',
                        width: i % 5 === 0 ? 2 : 1.2,
                        height: i % 5 === 0 ? 2 : 1.2,
                        borderRadius: '50%',
                        background: 'white',
                        opacity: Math.random() * 0.5 + 0.1,
                        top: `${Math.random() * 55}%`,
                        left: `${Math.random() * 100}%`,
                    }} />
                ))}
                {/* Moon */}
                <div style={{ position: 'absolute', top: '8%', right: '15%', width: 70, height: 70, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,180,255,0.18) 0%, transparent 70%)', filter: 'blur(4px)' }} />
                <div style={{ position: 'absolute', top: '10%', right: '16%', width: 24, height: 24, borderRadius: '50%', background: 'rgba(210,190,255,0.15)', border: '1px solid rgba(200,180,255,0.18)' }} />
            </div>

            <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 520, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.8rem' }}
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
                    style={{ textAlign: 'center', marginBottom: '2.5rem' }}
                >
                    <h2 style={{
                        fontSize: '1.35rem',
                        fontWeight: 700,
                        color: 'rgba(255,255,255,0.9)',
                        marginBottom: '0.6rem',
                        letterSpacing: '-0.01em',
                    }}>
                        {message || 'Sign in to access this feature'}
                    </h2>
                    <p style={{
                        fontSize: '0.9rem',
                        color: 'rgba(255,255,255,0.4)',
                        maxWidth: 340,
                        margin: '0 auto',
                        lineHeight: 1.6,
                    }}>
                        This area is reserved for members. Sign in to continue your journey, or explore our free resources.
                    </p>
                </motion.div>

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%', maxWidth: 300 }}
                >
                    <button
                        onClick={handleSignIn}
                        style={{
                            width: '100%',
                            padding: '0.75rem 1.25rem',
                            borderRadius: '0.75rem',
                            background: 'linear-gradient(135deg, #7c3aed, #5b21b6)',
                            color: 'white',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            border: 'none',
                            cursor: 'pointer',
                            boxShadow: '0 4px 20px rgba(124,58,237,0.35)',
                            transition: 'opacity 0.15s, transform 0.15s',
                            letterSpacing: '0.01em',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                        onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                        Sign In
                    </button>

                    <button
                        onClick={handleExplore}
                        style={{
                            width: '100%',
                            padding: '0.75rem 1.25rem',
                            borderRadius: '0.75rem',
                            background: 'transparent',
                            border: '1px solid rgba(139,92,246,0.5)',
                            color: '#a78bfa',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            transition: 'background 0.15s, transform 0.15s',
                            letterSpacing: '0.01em',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(139,92,246,0.1)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                        Explore Free Content
                    </button>
                </motion.div>
            </div>
        </div>
    );
}