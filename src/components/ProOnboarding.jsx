import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { X, ArrowRight, ArrowLeft, Target, Map, Compass, Shield, TrendingUp, Home, BookOpen, Play, BarChart3, MessageCircle, Wrench, PenLine } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function ProOnboarding({ onComplete, user }) {
    const [step, setStep] = useState(0);
    const [selectedGoal, setSelectedGoal] = useState(null);
    const [selectedPath, setSelectedPath] = useState(null);

    const goals = [
        {
            id: 'understand',
            icon: Map,
            title: 'Understand the System',
            description: 'Learn how money really works and what structures exist around you',
            color: 'from-blue-500 to-blue-600'
        },
        {
            id: 'protect',
            icon: Shield,
            title: 'Protect What I Have',
            description: 'Build stability and safeguard against financial volatility',
            color: 'from-green-500 to-green-600'
        },
        {
            id: 'grow',
            icon: TrendingUp,
            title: 'Grow My Wealth',
            description: 'Strategic wealth building and long-term financial expansion',
            color: 'from-purple-500 to-purple-600'
        }
    ];

    const paths = {
        understand: [
            { pillar: 1, title: 'Start with Personal Positioning', reason: 'Understand where you stand in the financial system' },
            { pillar: 2, title: 'Then Strategic Movement', reason: 'Learn how to navigate market conditions' },
            { pillar: 3, title: 'Master Tactical Navigation', reason: 'Make informed decisions with confidence' }
        ],
        protect: [
            { pillar: 4, title: 'Begin with Personal Architecture', reason: 'Build stable financial foundations' },
            { pillar: 2, title: 'Learn Strategic Movement', reason: 'Adapt to changes without panic' },
            { pillar: 1, title: 'Understand Personal Positioning', reason: 'Know your risk tolerance and capacity' }
        ],
        grow: [
            { pillar: 2, title: 'Start with Strategic Movement', reason: 'Timing and market understanding are key' },
            { pillar: 3, title: 'Master Tactical Navigation', reason: 'Execute strategic opportunities' },
            { pillar: 5, title: 'Focus on Wealth Continuity', reason: 'Build lasting generational wealth' }
        ]
    };

    const handleComplete = async () => {
        if (user?.email && selectedGoal) {
            const progressResults = await base44.entities.UserProgress.filter({ user_email: user.email });
            if (progressResults.length > 0) {
                await base44.entities.UserProgress.update(progressResults[0].id, {
                    personalization_profile: selectedGoal,
                    onboarding_completed: true
                });
            }
            await base44.entities.UserInteraction.create({
                user_email: user.email,
                interaction_type: 'onboarding_complete',
                metadata: { 
                    goal: selectedGoal,
                    path: selectedPath,
                    completed_at: new Date().toISOString()
                }
            });
        }
        onComplete();
    };

    const NAV_TABS = [
        { label: 'Home', desc: 'Market overview & orientation', icon: Home, color: '#f59e0b' },
        { label: 'Learn', desc: 'Structured lessons & progress', icon: BookOpen, color: '#8b5cf6' },
        { label: 'Act', desc: 'Daily action plans & execution', icon: Play, color: '#22c55e' },
        { label: 'Review', desc: 'Weekly reviews & journaling', icon: BarChart3, color: '#3b82f6' },
        { label: 'Ask', desc: 'AI crypto educator assistant', icon: MessageCircle, color: '#ec4899' },
        { label: 'Tools', desc: 'Calculators & decision support', icon: Wrench, color: '#06b6d4' },
        { label: 'Journal', desc: 'Notes & trade reflections', icon: PenLine, color: '#c084fc' },
    ];

    const steps = [
        // Step 0: Welcome
        <motion.div
            key="welcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
        >
            <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6" style={{ background: 'linear-gradient(135deg, #8b5cf6, #5b21b6)', boxShadow: '0 0 40px rgba(139,92,246,0.4)' }}>
                <Compass className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-light mb-4" style={{ color: 'rgba(255,255,255,0.9)' }}>
                Welcome to Untangled Pro
            </h2>
            <div className="max-w-xl mx-auto space-y-3" style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1rem', lineHeight: '1.7' }}>
                <p>This isn't about getting rich quick or following trends.</p>
                <p>This is about understanding the structures that quietly shape your options — and learning to move inside them with clarity.</p>
                <p>No urgency. No pressure. Just knowledge when you need it.</p>
            </div>
        </motion.div>,

        // Step 1: How to navigate
        <motion.div
            key="navigate"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
        >
            <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', boxShadow: '0 0 40px rgba(245,158,11,0.4)' }}>
                <Map className="h-10 w-10" style={{ color: '#070816' }} />
            </div>
            <h2 className="text-2xl md:text-3xl font-light mb-2" style={{ color: 'rgba(255,255,255,0.9)' }}>
                How to Navigate
            </h2>
            <p className="mb-6" style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.9rem' }}>
                Your top bar has everything you need. Here's what each tab does:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
                {NAV_TABS.slice(0, 7).map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <div key={tab.label} style={{
                            background: 'rgba(12,12,28,0.8)',
                            border: `1px solid ${tab.color}28`,
                            borderRadius: '0.75rem',
                            padding: '0.8rem 0.6rem',
                            textAlign: 'center',
                        }}>
                            <div style={{ width: 32, height: 32, borderRadius: '0.5rem', background: `${tab.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem' }}>
                                <Icon size={15} color={tab.color} />
                            </div>
                            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: tab.color, marginBottom: '0.15rem' }}>{tab.label}</div>
                            <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.35)', lineHeight: 1.3 }}>{tab.desc}</div>
                        </div>
                    );
                })}
            </div>
        </motion.div>,

        // Step 2: Choose your goal
        <motion.div
            key="goal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
        >
            <h2 className="text-2xl md:text-3xl font-light mb-2" style={{ color: 'rgba(255,255,255,0.9)' }}>
                What Brings You Here?
            </h2>
            <p className="mb-6" style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.9rem' }}>
                Choose what resonates most right now. You can always explore everything later.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                {goals.map((goal) => {
                    const Icon = goal.icon;
                    const isSelected = selectedGoal === goal.id;
                    return (
                        <motion.button
                            key={goal.id}
                            onClick={() => setSelectedGoal(goal.id)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                padding: '1.25rem',
                                borderRadius: '1rem',
                                border: isSelected ? '2px solid #f59e0b' : '2px solid rgba(140,90,255,0.2)',
                                background: isSelected ? 'rgba(245,158,11,0.08)' : 'rgba(12,12,28,0.8)',
                                textAlign: 'left',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                            }}
                        >
                            <div style={{ width: 48, height: 48, borderRadius: '0.75rem', background: goal.id === 'understand' ? 'linear-gradient(135deg, #3b82f6, #2563eb)' : goal.id === 'protect' ? 'linear-gradient(135deg, #22c55e, #15803d)' : 'linear-gradient(135deg, #a855f7, #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
                                <Icon className="h-6 w-6 text-white" />
                            </div>
                            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'rgba(255,255,255,0.85)', marginBottom: '0.3rem' }}>{goal.title}</h3>
                            <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>{goal.description}</p>
                            {isSelected && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', fontWeight: 600, color: '#f59e0b' }}>
                                    <Target className="h-3.5 w-3.5" /> Selected
                                </motion.div>
                            )}
                        </motion.button>
                    );
                })}
            </div>
        </motion.div>,

        // Step 3: Personalized path
        <motion.div
            key="path"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
        >
            <h2 className="text-2xl md:text-3xl font-light mb-2" style={{ color: 'rgba(255,255,255,0.9)' }}>
                Your Learning Path
            </h2>
            <p className="mb-6" style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.9rem' }}>
                Based on your goal, here's a recommended order. You can always explore freely.
            </p>
            {selectedGoal && paths[selectedGoal] && (
                <div className="max-w-lg mx-auto space-y-3">
                    {paths[selectedGoal].map((item, idx) => (
                        <motion.div
                            key={item.pillar}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            style={{ padding: '1rem 1.25rem', borderRadius: '0.75rem', background: 'rgba(12,12,28,0.8)', border: '1px solid rgba(140,90,255,0.2)', display: 'flex', alignItems: 'flex-start', gap: '1rem', textAlign: 'left' }}
                        >
                            <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#070816' }}>{idx + 1}</span>
                            </div>
                            <div>
                                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'rgba(255,255,255,0.85)', marginBottom: '0.2rem' }}>{item.title}</div>
                                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>{item.reason}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
            <div style={{ maxWidth: '32rem', margin: '1.5rem auto 0', padding: '0.9rem 1.25rem', borderRadius: '0.75rem', background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.18)' }}>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.55 }}>
                    <strong style={{ color: 'rgba(255,255,255,0.75)' }}>Remember:</strong> This is a suggestion, not a rule. Jump between pillars as your needs change.
                </p>
            </div>
        </motion.div>,

        // Step 4: Ready
        <motion.div
            key="begin"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
        >
            <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6" style={{ background: 'linear-gradient(135deg, #22c55e, #15803d)', boxShadow: '0 0 40px rgba(34,197,94,0.35)' }}>
                <Shield className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-light mb-4" style={{ color: 'rgba(255,255,255,0.9)' }}>
                You're All Set
            </h2>
            <div className="max-w-xl mx-auto space-y-3" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1rem', lineHeight: '1.7' }}>
                <p>Your dashboard is now set up and personalized.</p>
                <p>Start on <strong style={{ color: '#f59e0b' }}>Home</strong> to check market orientation, then explore <strong style={{ color: '#8b5cf6' }}>Learn</strong> for your first lesson.</p>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>Take your time. Markets will always be there.</p>
            </div>
        </motion.div>
    ];

    const progress = ((step + 1) / steps.length) * 100;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
                position: 'fixed', inset: 0, zIndex: 100,
                background: 'rgba(3,3,15,0.96)', backdropFilter: 'blur(12px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '1rem',
            }}
        >
            <div style={{ width: '100%', maxWidth: '44rem', maxHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                {/* Header: progress + skip */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', flexShrink: 0 }}>
                    <div style={{ flex: 1, height: 4, borderRadius: 99, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            style={{ height: '100%', background: 'linear-gradient(90deg, #8b5cf6, #a78bfa)', borderRadius: 99 }}
                        />
                    </div>
                    <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', whiteSpace: 'nowrap' }}>{step + 1}/{steps.length}</span>
                    {step < steps.length - 1 && (
                        <button
                            onClick={handleComplete}
                            style={{
                                fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none',
                                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem',
                                padding: '0.3rem 0.5rem', borderRadius: '0.4rem', whiteSpace: 'nowrap',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.75)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; e.currentTarget.style.background = 'none'; }}
                        >
                            Skip <X size={13} />
                        </button>
                    )}
                </div>

                {/* Content — scrollable */}
                <div style={{ flex: 1, overflowY: 'auto', minHeight: 0, display: 'flex', alignItems: 'center', padding: '0.5rem 0' }}>
                    <div style={{ width: '100%' }}>
                        <AnimatePresence mode="wait">
                            <div key={step} style={{ width: '100%' }}>
                                {steps[step]}
                            </div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Footer navigation — fixed at bottom of modal */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', flexShrink: 0, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <button
                        onClick={() => setStep(s => s - 1)}
                        disabled={step === 0}
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                            padding: '0.6rem 1rem', borderRadius: '0.6rem',
                            background: 'transparent', border: '1px solid rgba(255,255,255,0.12)',
                            color: step === 0 ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.55)',
                            fontSize: '0.82rem', fontWeight: 600, cursor: step === 0 ? 'default' : 'pointer',
                            transition: 'all 0.15s',
                        }}
                        onMouseEnter={e => { if (step > 0) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = 'white'; }}}
                        onMouseLeave={e => { if (step > 0) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; }}}
                    >
                        <ArrowLeft size={14} /> Back
                    </button>

                    {step < steps.length - 1 ? (
                        <button
                            onClick={() => {
                                if (step === 2 && !selectedGoal) return;
                                if (step === 2 && selectedGoal) setSelectedPath(paths[selectedGoal]);
                                setStep(step + 1);
                            }}
                            disabled={step === 2 && !selectedGoal}
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                padding: '0.6rem 1.5rem', borderRadius: '0.6rem',
                                background: (step === 2 && !selectedGoal) ? 'rgba(139,92,246,0.2)' : 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
                                border: 'none',
                                color: (step === 2 && !selectedGoal) ? 'rgba(255,255,255,0.25)' : 'white',
                                fontSize: '0.85rem', fontWeight: 700,
                                cursor: (step === 2 && !selectedGoal) ? 'default' : 'pointer',
                                boxShadow: (step === 2 && !selectedGoal) ? 'none' : '0 0 24px rgba(139,92,246,0.4)',
                                transition: 'all 0.15s',
                            }}
                        >
                            Continue <ArrowRight size={15} />
                        </button>
                    ) : (
                        <button
                            onClick={handleComplete}
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                padding: '0.6rem 2rem', borderRadius: '0.6rem',
                                background: 'linear-gradient(135deg, #22c55e, #15803d)',
                                border: 'none',
                                color: 'white', fontSize: '0.9rem', fontWeight: 700,
                                cursor: 'pointer',
                                boxShadow: '0 0 28px rgba(34,197,94,0.45)',
                            }}
                        >
                            Get Started <ArrowRight size={16} />
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
}