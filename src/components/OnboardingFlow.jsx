import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, BookOpen, Compass, Shield, MessageCircle, CheckCircle2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const STEPS = [
    {
        id: 'welcome',
        emoji: '✦',
        title: 'Welcome to Untangled',
        subtitle: 'Calm clarity in a noisy world',
        body: "You're here because you want to understand crypto — not just follow it. This app is built to educate, not excite. No price predictions. No hype. Just clear thinking.",
        cta: 'Show me around',
    },
    {
        id: 'learn',
        icon: BookOpen,
        iconColor: '#8b5cf6',
        title: 'Start with Learn',
        subtitle: 'Your first stop',
        body: "Go to the Learn tab and open Lesson 1. It's short, focused, and designed to give you real context — not information overload. Each lesson builds on the last.",
        tip: '📚 Tip: You can complete a lesson in under 10 minutes.',
        cta: 'Got it',
    },
    {
        id: 'orientation',
        icon: Compass,
        iconColor: '#f59e0b',
        title: 'Check Market Orientation',
        subtitle: 'Your calm anchor',
        body: "On the Home tab, Market Orientation shows you where we are in the crypto cycle — in plain English. When markets feel chaotic, come here first before doing anything.",
        tip: '🧭 Tip: This is your return trigger during volatility.',
        cta: 'Makes sense',
    },
    {
        id: 'ask',
        icon: MessageCircle,
        iconColor: '#22c55e',
        title: 'Ask Anything',
        subtitle: 'Your patient guide',
        body: "The Ask tab is your personal crypto educator. Ask any question — basic or complex — and get a calm, educational answer. No judgment. No jargon.",
        tip: '💬 Tip: Start by asking "What is a market cycle?"',
        cta: 'Perfect',
    },
    {
        id: 'pace',
        icon: Shield,
        iconColor: '#60a5fa',
        title: 'Go at your own pace',
        subtitle: 'No pressure. Ever.',
        body: "There's no rush. The app tracks your progress automatically. The best investors are patient learners — not fast movers. Learn one thing at a time, and it compounds.",
        cta: "Let's begin",
        isLast: true,
    },
];

export default function OnboardingFlow({ onComplete }) {
    const [step, setStep] = useState(0);
    const [saving, setSaving] = useState(false);
    const current = STEPS[step];

    const handleComplete = async () => {
        setSaving(true);
        try {
            const user = await base44.auth.me();
            const progressResults = await base44.entities.UserProgress.filter({ user_email: user.email });
            if (progressResults.length > 0) {
                await base44.entities.UserProgress.update(progressResults[0].id, { onboarding_completed: true });
            } else {
                await base44.entities.UserProgress.create({ user_email: user.email, onboarding_completed: true });
            }
        } catch (e) {
            // silent
        }
        setSaving(false);
        onComplete();
    };

    const next = () => {
        if (current.isLast) {
            handleComplete();
        } else {
            setStep(s => s + 1);
        }
    };

    const IconComp = current.icon;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
                position: 'fixed', inset: 0, zIndex: 9999,
                background: 'rgba(4,4,18,0.92)', backdropFilter: 'blur(16px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem',
                fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif',
            }}
        >
            <motion.div
                initial={{ scale: 0.94, y: 24 }}
                animate={{ scale: 1, y: 0 }}
                style={{
                    width: '100%', maxWidth: 480,
                    background: 'linear-gradient(160deg, #0f0d22 0%, #0a0818 100%)',
                    border: '1px solid rgba(139,92,246,0.22)',
                    borderRadius: '1.5rem',
                    boxShadow: '0 0 60px rgba(100,60,220,0.18)',
                    overflow: 'hidden',
                }}
            >
                {/* Progress dots */}
                <div style={{ padding: '1.5rem 1.75rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                        {STEPS.map((_, i) => (
                            <div key={i} style={{
                                height: 3, borderRadius: 99,
                                width: i === step ? 24 : 8,
                                background: i <= step ? '#8b5cf6' : 'rgba(255,255,255,0.1)',
                                transition: 'all 0.3s ease',
                            }} />
                        ))}
                    </div>
                    <button
                        onClick={handleComplete}
                        style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.42)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '0.4rem', cursor: 'pointer', padding: '0.3rem 0.65rem', transition: 'all 0.15s' }}
                        onMouseEnter={e => { e.currentTarget.style.color = 'white'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
                        onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.42)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                    >
                        Skip
                    </button>
                </div>

                {/* Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.22 }}
                        style={{ padding: '2rem 1.75rem 1.5rem' }}
                    >
                        {/* Icon */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            {step === 0 ? (
                                <div style={{
                                    width: 56, height: 56, borderRadius: '1rem',
                                    background: 'linear-gradient(135deg,#7c3aed,#4c1d95)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '1.5rem', boxShadow: '0 0 28px rgba(139,92,246,0.4)',
                                }}>✦</div>
                            ) : IconComp ? (
                                <div style={{
                                    width: 52, height: 52, borderRadius: '0.875rem',
                                    background: `${current.iconColor}18`,
                                    border: `1px solid ${current.iconColor}35`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <IconComp size={22} color={current.iconColor} />
                                </div>
                            ) : null}
                        </div>

                        {/* Text */}
                        <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em', color: 'rgba(139,92,246,0.7)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                            {current.subtitle}
                        </div>
                        <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'white', margin: '0 0 0.9rem', lineHeight: 1.2 }}>
                            {current.title}
                        </h2>
                        <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.56)', lineHeight: 1.75, margin: '0 0 1.25rem' }}>
                            {current.body}
                        </p>

                        {current.tip && (
                            <div style={{
                                background: 'rgba(139,92,246,0.08)',
                                border: '1px solid rgba(139,92,246,0.18)',
                                borderRadius: '0.75rem',
                                padding: '0.75rem 1rem',
                                fontSize: '0.78rem',
                                color: 'rgba(255,255,255,0.5)',
                                lineHeight: 1.6,
                                marginBottom: '1.25rem',
                            }}>
                                {current.tip}
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* Footer */}
                <div style={{ padding: '0 1.75rem 1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {step > 0 ? (
                        <button
                            onClick={() => setStep(s => s - 1)}
                            style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.45rem', cursor: 'pointer', padding: '0.4rem 0.9rem', transition: 'all 0.15s' }}
                            onMouseEnter={e => { e.currentTarget.style.color = 'white'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
                            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                        >
                            ← Back
                        </button>
                    ) : <div />}

                    <button
                        onClick={next}
                        disabled={saving}
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                            padding: '0.7rem 1.5rem', borderRadius: '0.75rem',
                            background: current.isLast
                                ? 'linear-gradient(135deg,#7c3aed,#5b21b6)'
                                : 'linear-gradient(135deg,#8b5cf6,#6d28d9)',
                            border: 'none', color: 'white', fontWeight: 700, fontSize: '0.88rem',
                            cursor: saving ? 'not-allowed' : 'pointer',
                            boxShadow: '0 0 20px rgba(139,92,246,0.35)',
                            opacity: saving ? 0.7 : 1,
                        }}
                    >
                        {saving ? 'Setting up...' : current.cta}
                        {!current.isLast && <ArrowRight size={15} />}
                        {current.isLast && !saving && <CheckCircle2 size={15} />}
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}