import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, BookOpen, BarChart2, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const STEPS = [
    {
        icon: MessageCircle,
        iconColor: '#a78bfa',
        iconBg: 'rgba(139,92,246,0.15)',
        tag: 'Step 1 of 3',
        title: 'Meet Ask Untangled',
        body: 'Tap the Ask tab any time you have a question — basic or complex. Your patient crypto guide explains things in plain English, with no jargon and no judgment.',
        tip: '💬 Try asking "What is a market cycle?" to get started.',
    },
    {
        icon: BookOpen,
        iconColor: '#60a5fa',
        iconBg: 'rgba(96,165,250,0.15)',
        tag: 'Step 2 of 3',
        title: 'Track Your Learning Progress',
        body: 'Your progress through all 12 lessons is always visible at the top of this Learn page. Each lesson builds on the last — there\'s no skipping ahead, just steady clarity.',
        tip: '📊 Your progress bar updates automatically as you complete each lesson.',
    },
    {
        icon: BarChart2,
        iconColor: '#34d399',
        iconBg: 'rgba(52,211,153,0.15)',
        tag: 'Step 3 of 3',
        title: 'Stay Synced With the Market',
        body: 'As market conditions shift, your content updates too. Check the "What to Watch Right Now" section below for AI-curated resources matched to the current cycle stage.',
        tip: '🧭 We\'ll also email you when the market cycle changes so your learning stays relevant.',
    },
];

export default function LearnHubOnboarding({ onDismiss }) {
    const [step, setStep] = useState(0);
    const current = STEPS[step];
    const Icon = current.icon;
    const isLast = step === STEPS.length - 1;

    const handleDone = async () => {
        try {
            const user = await base44.auth.me();
            if (user) {
                const results = await base44.entities.UserProgress.filter({ user_email: user.email });
                if (results.length > 0) {
                    await base44.entities.UserProgress.update(results[0].id, { learnhub_onboarding_seen: true });
                }
            }
        } catch (_) {}
        onDismiss();
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
                position: 'fixed', inset: 0, zIndex: 9999,
                background: 'rgba(4,3,18,0.88)', backdropFilter: 'blur(14px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.25rem',
                fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
            }}
        >
            <motion.div
                initial={{ scale: 0.93, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                style={{
                    width: '100%', maxWidth: 440,
                    background: 'linear-gradient(160deg, #0f0c22 0%, #0a0816 100%)',
                    border: '1px solid rgba(139,92,246,0.25)',
                    borderRadius: '1.5rem',
                    boxShadow: '0 0 70px rgba(100,60,220,0.2)',
                    overflow: 'hidden',
                    position: 'relative',
                }}
            >
                {/* Dismiss */}
                <button
                    onClick={handleDone}
                    style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.25)', zIndex: 10, padding: '0.25rem' }}
                >
                    <X size={16} />
                </button>

                {/* Step dots */}
                <div style={{ padding: '1.5rem 1.75rem 0', display: 'flex', gap: '0.4rem' }}>
                    {STEPS.map((_, i) => (
                        <div key={i} style={{
                            height: 3, borderRadius: 99,
                            width: i === step ? 28 : 10,
                            background: i <= step ? '#8b5cf6' : 'rgba(255,255,255,0.1)',
                            transition: 'all 0.3s ease',
                        }} />
                    ))}
                </div>

                {/* Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        transition={{ duration: 0.2 }}
                        style={{ padding: '1.75rem 1.75rem 0' }}
                    >
                        {/* Icon */}
                        <div style={{
                            width: 50, height: 50, borderRadius: '0.875rem',
                            background: current.iconBg, border: `1px solid ${current.iconColor}30`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            marginBottom: '1.25rem',
                        }}>
                            <Icon size={22} color={current.iconColor} />
                        </div>

                        <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.12em', color: 'rgba(139,92,246,0.65)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
                            {current.tag}
                        </div>
                        <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'white', margin: '0 0 0.75rem', lineHeight: 1.2 }}>
                            {current.title}
                        </h2>
                        <p style={{ fontSize: '0.86rem', color: 'rgba(255,255,255,0.52)', lineHeight: 1.75, margin: '0 0 1rem' }}>
                            {current.body}
                        </p>
                        <div style={{
                            background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.18)',
                            borderRadius: '0.7rem', padding: '0.65rem 0.9rem',
                            fontSize: '0.76rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6,
                            marginBottom: '0.25rem',
                        }}>
                            {current.tip}
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Footer */}
                <div style={{ padding: '1.25rem 1.75rem 1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {step > 0 ? (
                        <button onClick={() => setStep(s => s - 1)}
                            style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.28)', background: 'none', border: 'none', cursor: 'pointer', padding: '0.4rem' }}>
                            ← Back
                        </button>
                    ) : <div />}

                    <button
                        onClick={isLast ? handleDone : () => setStep(s => s + 1)}
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
                            padding: '0.65rem 1.4rem', borderRadius: '0.75rem',
                            background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
                            border: 'none', color: 'white', fontWeight: 700, fontSize: '0.86rem',
                            cursor: 'pointer', boxShadow: '0 0 20px rgba(139,92,246,0.35)',
                        }}
                    >
                        {isLast ? <><CheckCircle2 size={14} /> Got it</> : <>Next <ArrowRight size={14} /></>}
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}