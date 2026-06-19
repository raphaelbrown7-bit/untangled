import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { createPageUrl } from '@/utils';

// ── Cinematic Mountain SVG Background ──
function MountainBackground() {
    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
            {/* Star field */}
            {Array.from({ length: 60 }).map((_, i) => (
                <div
                    key={i}
                    style={{
                        position: 'absolute',
                        width: i % 7 === 0 ? 2.5 : 1.5,
                        height: i % 7 === 0 ? 2.5 : 1.5,
                        borderRadius: '50%',
                        background: 'white',
                        opacity: Math.random() * 0.6 + 0.15,
                        top: `${Math.random() * 55}%`,
                        left: `${Math.random() * 100}%`,
                    }}
                />
            ))}

            {/* Moon glow */}
            <div style={{
                position: 'absolute',
                top: '6%',
                right: '14%',
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(200,180,255,0.22) 0%, transparent 70%)',
                filter: 'blur(6px)',
            }} />
            <div style={{
                position: 'absolute',
                top: '8%',
                right: '15.5%',
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: 'rgba(210,190,255,0.18)',
                border: '1px solid rgba(200,180,255,0.2)',
            }} />

            {/* Mountains SVG */}
            <svg
                viewBox="0 0 1440 500"
                preserveAspectRatio="xMidYMax slice"
                style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '70%' }}
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Far mountains */}
                <path d="M0,500 L0,300 L120,200 L240,280 L380,150 L520,260 L660,180 L780,240 L900,160 L1040,250 L1160,170 L1300,240 L1440,190 L1440,500 Z"
                    fill="rgba(40,20,80,0.55)" />
                {/* Mid mountains */}
                <path d="M0,500 L0,370 L80,290 L200,360 L320,240 L460,330 L580,220 L720,310 L860,200 L960,280 L1080,230 L1200,300 L1320,250 L1440,310 L1440,500 Z"
                    fill="rgba(25,10,60,0.7)" />
                {/* Near mountains */}
                <path d="M0,500 L0,420 L100,340 L220,420 L360,300 L500,400 L620,310 L760,390 L880,320 L1020,400 L1140,330 L1280,410 L1440,360 L1440,500 Z"
                    fill="rgba(15,5,40,0.85)" />
                {/* Foreground */}
                <path d="M0,500 L0,460 L200,440 L400,460 L600,440 L800,460 L1000,440 L1200,460 L1440,445 L1440,500 Z"
                    fill="rgba(8,6,19,0.95)" />
            </svg>

            {/* Purple horizon glow */}
            <div style={{
                position: 'absolute',
                bottom: '28%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '70%',
                height: 120,
                background: 'radial-gradient(ellipse, rgba(139,92,246,0.18) 0%, transparent 70%)',
                filter: 'blur(20px)',
            }} />

            {/* Top fade overlay */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0,
                height: '40%',
                background: 'linear-gradient(to bottom, #080613 0%, transparent 100%)',
            }} />
            {/* Bottom fade overlay */}
            <div style={{
                position: 'absolute',
                bottom: 0, left: 0, right: 0,
                height: '25%',
                background: 'linear-gradient(to top, #080613 0%, transparent 100%)',
            }} />
        </div>
    );
}

export default function Landing() {
    const navigate = useNavigate();
    const [checking, setChecking] = useState(true);
    const params = new URLSearchParams(window.location.search);
    const justSignedOut = params.get('signedOut') === 'true';

    // If already logged in and not coming from logout, go straight to Home
    useEffect(() => {
        base44.auth.isAuthenticated().then((authed) => {
            if (authed && !justSignedOut) {
                navigate(createPageUrl('ProDashboard'), { replace: true });
            } else {
                setChecking(false);
            }
        });
    }, [navigate, justSignedOut]);

    if (checking) return null;

    const handleSignIn = () => {
        navigate('/login');
    };

    const handleExplore = () => {
        navigate('/Learn');
    };

    const handleUpgrade = () => {
        navigate('/ChoosePlan');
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
            <MountainBackground />

            <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 680, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                {/* ── Logo ── */}
                <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}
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

                {/* ── Tagline ── */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    style={{ textAlign: 'center', marginBottom: justSignedOut ? '1.75rem' : '3.5rem' }}
                >
                    {justSignedOut ? (
                        <>
                            <h1 style={{
                                fontSize: 'clamp(1.5rem, 5vw, 2.2rem)',
                                fontWeight: 800,
                                color: 'rgba(255,255,255,0.94)',
                                letterSpacing: '-0.02em',
                                lineHeight: 1.2,
                                marginBottom: '0.5rem',
                            }}>
                                Welcome to{' '}
                                <span style={{ background: 'linear-gradient(90deg, #a78bfa, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                    Untangled
                                </span>
                            </h1>
                            <div style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                background: 'rgba(34,197,94,0.1)',
                                border: '1px solid rgba(34,197,94,0.18)',
                                borderRadius: '0.6rem',
                                padding: '0.4rem 0.85rem',
                                marginBottom: '0.85rem',
                            }}>
                                <span style={{ fontSize: '0.75rem' }}>✓</span>
                                <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'rgba(34,197,94,0.85)' }}>
                                    You've safely signed out.
                                </span>
                            </div>
                            <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.42)', maxWidth: 420, margin: '0 auto', lineHeight: 1.6 }}>
                                Continue exploring free lessons and resources, or sign back in to continue your journey.
                            </p>
                        </>
                    ) : (
                        <>
                            <h1 style={{
                                fontSize: 'clamp(2rem, 6vw, 3rem)',
                                fontWeight: 800,
                                color: 'rgba(255,255,255,0.94)',
                                letterSpacing: '-0.02em',
                                lineHeight: 1.18,
                                marginBottom: '0.75rem',
                            }}>
                                Crypto, untangled.{' '}
                                <span style={{ background: 'linear-gradient(90deg, #a78bfa, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                    Finally.
                                </span>
                            </h1>
                            <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.42)', maxWidth: 380, margin: '0 auto', lineHeight: 1.6 }}>
                                Real education. No hype. No jargon. Just clarity.
                            </p>
                        </>
                    )}
                </motion.div>

                {/* ── Cards ── */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    style={{
                        display: 'flex',
                        gap: '1.25rem',
                        width: '100%',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        marginBottom: '2.5rem',
                    }}
                >
                    {/* Card 1 — Pro Subscriber */}
                    <div style={{
                        flex: '1 1 260px',
                        maxWidth: 300,
                        background: 'rgba(139,92,246,0.08)',
                        border: '1px solid rgba(139,92,246,0.25)',
                        borderRadius: '1.25rem',
                        padding: '2rem 1.75rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        gap: '1rem',
                        boxShadow: '0 0 40px rgba(139,92,246,0.2)',
                    }}>
                        <span style={{ fontSize: '2rem' }}>💎</span>
                        <div>
                            <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', color: '#a78bfa', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                                Already a Member
                            </div>
                            <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, margin: 0 }}>
                                Sign in to access your full dashboard, lessons, market tools and portfolio tracker.
                            </p>
                        </div>
                        <button
                            onClick={handleSignIn}
                            style={{
                                width: '100%',
                                padding: '0.7rem 1.25rem',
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
                    </div>

                    {/* Card 2 — Free Preview */}
                    <div style={{
                        flex: '1 1 260px',
                        maxWidth: 300,
                        background: 'rgba(139,92,246,0.04)',
                        border: '1px solid rgba(139,92,246,0.18)',
                        borderRadius: '1.25rem',
                        padding: '2rem 1.75rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        gap: '1rem',
                    }}>
                        <span style={{ fontSize: '2rem' }}>👀</span>
                        <div>
                            <div style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', color: 'rgba(167,139,250,0.6)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                                Just Exploring
                            </div>
                            <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, margin: 0 }}>
                                Browse the free lessons and see what Untangled is about — no account needed.
                            </p>
                        </div>
                        <button
                            onClick={handleExplore}
                            style={{
                                width: '100%',
                                padding: '0.7rem 1.25rem',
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
                    </div>
                </motion.div>

                {/* ── Bottom Section ── */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}
                >
                    <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.35)', margin: 0 }}>
                        Want full access?{' '}
                        <button
                            onClick={handleUpgrade}
                            style={{ background: 'none', border: 'none', color: '#a78bfa', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', padding: 0 }}
                        >
                            Upgrade to Pro →
                        </button>
                    </p>
                    <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.2)', margin: 0, maxWidth: 360, lineHeight: 1.6 }}>
                        Untangled helps everyday people navigate crypto with clarity and confidence.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
