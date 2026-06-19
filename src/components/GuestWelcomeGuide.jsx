import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Share2, X, Compass, BookOpen, Sparkles, Heart, Copy, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FREE_ZONES = [
    {
        icon: Compass,
        label: 'Awareness Lessons',
        desc: '3 preview lessons on how crypto markets work — no jargon, no hype.',
        path: '/FreeAwareness',
        color: '#a78bfa',
    },
    {
        icon: BookOpen,
        label: 'Learn Hub',
        desc: 'Curated educational content covering crypto fundamentals at your own pace.',
        path: '/Learn',
        color: '#60a5fa',
    },
    {
        icon: Sparkles,
        label: 'Crypto Concepts',
        desc: 'Bite-sized explainers on blockchain, cycles, and market structure.',
        path: '/Learn',
        color: '#34d399',
    },
];

const PRO_TEASERS = [
    'Full interactive dashboard with market tracking',
    'Personal portfolio tools & profit planning',
    'Ask Untangled — your AI crypto guide',
    'Journal, alerts, and weekly intelligence briefings',
];

export default function GuestWelcomeGuide({ onDismiss, embedded = false }) {
    const [step, setStep] = useState(0);
    const [copied, setCopied] = useState(false);
    const navigate = useNavigate();

    const shareText = "I found this free crypto education platform called Untangled — finally, someone explains this stuff without the hype. Check it out:";
    const shareUrl = typeof window !== 'undefined' ? window.location.origin : '';

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {}
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({ title: 'Untangled — Crypto Education, Finally Clear', text: shareText, url: shareUrl });
            } catch {}
        } else {
            handleCopyLink();
        }
    };

    if (embedded) {
        return (
            <div style={{
                background: 'rgba(139,92,246,0.06)',
                border: '1px solid rgba(139,92,246,0.2)',
                borderRadius: '1.25rem',
                padding: '1.75rem',
            }}>
                <GuideInner step={step} setStep={setStep} copied={copied} handleCopyLink={handleCopyLink}
                    handleShare={handleShare} navigate={navigate} onDismiss={onDismiss} embedded />
            </div>
        );
    }

    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 200,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', padding: '1rem',
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                style={{
                    background: '#0f0c1f', border: '1px solid rgba(139,92,246,0.25)',
                    borderRadius: '1.5rem', padding: '2rem 1.75rem', maxWidth: 480, width: '100%',
                    maxHeight: '90vh', overflowY: 'auto',
                    boxShadow: '0 0 60px rgba(139,92,246,0.25)',
                }}
            >
                <GuideInner step={step} setStep={setStep} copied={copied} handleCopyLink={handleCopyLink}
                    handleShare={handleShare} navigate={navigate} onDismiss={onDismiss} />
            </motion.div>
        </div>
    );
}

function GuideInner({ step, setStep, copied, handleCopyLink, handleShare, navigate, onDismiss, embedded }) {
    return (
        <div style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '1.8rem' }}>👋</span>
                    <div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'rgba(255,255,255,0.92)', lineHeight: 1.3 }}>
                            Welcome to Untangled
                        </div>
                        <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.15rem' }}>
                            Crypto education, finally clear.
                        </div>
                    </div>
                </div>
                {onDismiss && !embedded && (
                    <button onClick={onDismiss} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)', cursor: 'pointer', padding: 4 }}>
                        <X size={18} />
                    </button>
                )}
            </div>

            {/* Step indicators */}
            <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '1.25rem' }}>
                {[0, 1, 2].map(i => (
                    <div key={i} style={{
                        flex: 1, height: 3, borderRadius: 99,
                        background: i <= step ? '#7c3aed' : 'rgba(255,255,255,0.08)',
                        transition: 'background 0.3s',
                    }} />
                ))}
            </div>

            {/* Step content */}
            <AnimatePresence mode="wait">
                {step === 0 && (
                    <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                        <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, margin: '0 0 1.25rem' }}>
                            We believe crypto education should be{' '}
                            <span style={{ color: '#a78bfa', fontWeight: 600 }}>clear, calm, and jargon-free</span>.
                            No hype. No price predictions. Just real understanding — whether you're here for 5 minutes or ready to go deep.
                        </p>

                        <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', color: '#a78bfa', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
                            What you can explore right now — free:
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1.25rem' }}>
                            {FREE_ZONES.map((zone) => {
                                const Icon = zone.icon;
                                return (
                                    <button key={zone.path} onClick={() => navigate(zone.path)}
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: '0.65rem',
                                            background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.15)',
                                            borderRadius: '0.85rem', padding: '0.7rem 0.85rem', cursor: 'pointer',
                                            textAlign: 'left', width: '100%', transition: 'all 0.15s',
                                        }}
                                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(139,92,246,0.12)'; e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(139,92,246,0.06)'; e.currentTarget.style.borderColor = 'rgba(139,92,246,0.15)'; }}
                                    >
                                        <Icon size={18} style={{ color: zone.color, flexShrink: 0 }} />
                                        <div>
                                            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>{zone.label}</div>
                                            <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.4 }}>{zone.desc}</div>
                                        </div>
                                        <ArrowRight size={14} style={{ color: 'rgba(255,255,255,0.25)', marginLeft: 'auto', flexShrink: 0 }} />
                                    </button>
                                );
                            })}
                        </div>

                        <button onClick={() => setStep(1)}
                            style={{
                                width: '100%', padding: '0.65rem', borderRadius: '0.75rem',
                                background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)',
                                color: '#c4b5fd', fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', transition: 'all 0.15s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(139,92,246,0.22)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(139,92,246,0.15)'; }}
                        >
                            See what Pro unlocks →
                        </button>
                    </motion.div>
                )}

                {step === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.75rem' }}>
                            <span style={{ fontSize: '1.2rem' }}>💎</span>
                            <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'rgba(255,255,255,0.88)' }}>Pro unlocks the full toolkit</span>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1.25rem' }}>
                            {PRO_TEASERS.map((item, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                                    <span style={{ color: '#34d399', fontSize: '0.75rem', marginTop: 1, flexShrink: 0 }}>✓</span>
                                    <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>{item}</span>
                                </div>
                            ))}
                        </div>

                        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', lineHeight: 1.6, margin: '0 0 1rem', fontStyle: 'italic' }}>
                            No pressure. Explore the free content first. If it clicks, we'd love to have you.
                        </p>

                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button onClick={() => setStep(0)} style={{ flex: 1, padding: '0.6rem', borderRadius: '0.75rem', background: 'transparent', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.5)', fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer' }}>
                                ← Back
                            </button>
                            <button onClick={() => setStep(2)} style={{ flex: 1, padding: '0.6rem', borderRadius: '0.75rem', background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', color: '#c4b5fd', fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer' }}>
                                One more thing →
                            </button>
                        </div>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                            <Heart size={28} style={{ color: '#f472b6', marginBottom: '0.5rem' }} />
                            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'rgba(255,255,255,0.88)', marginBottom: '0.35rem' }}>
                                Know someone who'd get this?
                            </div>
                            <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, margin: 0 }}>
                                Even if crypto isn't your thing, you probably know someone curious about it. Someone who's been overwhelmed by the noise. Untangled was built for them — a calm, clear starting point.
                            </p>
                        </div>

                        <button onClick={handleShare}
                            style={{
                                width: '100%', padding: '0.7rem', borderRadius: '0.75rem',
                                background: 'linear-gradient(135deg, #7c3aed, #5b21b6)',
                                border: 'none', color: 'white', fontWeight: 700, fontSize: '0.85rem',
                                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                gap: '0.5rem', marginBottom: '0.5rem',
                                boxShadow: '0 4px 20px rgba(124,58,237,0.3)', transition: 'opacity 0.15s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; }}
                            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
                        >
                            <Share2 size={16} /> Share Untangled
                        </button>

                        <button onClick={handleCopyLink}
                            style={{
                                width: '100%', padding: '0.55rem', borderRadius: '0.75rem',
                                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                                color: copied ? '#34d399' : 'rgba(255,255,255,0.45)',
                                fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
                                transition: 'all 0.15s',
                            }}
                        >
                            {copied ? <Check size={14} /> : <Copy size={14} />}
                            {copied ? 'Link copied!' : 'Copy link instead'}
                        </button>

                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                            <button onClick={() => setStep(1)} style={{ flex: 1, padding: '0.55rem', borderRadius: '0.75rem', background: 'transparent', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.5)', fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer' }}>
                                ← Back
                            </button>
                            {onDismiss && !embedded && (
                                <button onClick={onDismiss} style={{ flex: 1, padding: '0.55rem', borderRadius: '0.75rem', background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.25)', color: '#60a5fa', fontWeight: 600, fontSize: '0.78rem', cursor: 'pointer' }}>
                                    Start Exploring
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
