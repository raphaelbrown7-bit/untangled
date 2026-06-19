import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Compass, ClipboardList, Zap, CheckCircle2 } from 'lucide-react';
import PortfolioReview from './PortfolioReview';
import ScenarioPlaybooks from './ScenarioPlaybooks';
import MyProfitPlan from '@/components/profitplan/MyProfitPlan';

// ─── Wave content ────────────────────────────────────────────────────────────
const WAVE_CONTEXT = {
    1: {
        phase: 'Early Recovery',
        focus: 'Stay patient. Something is beginning to shift — but it is still early.',
        explanation: 'The market is showing early signs of life. Most people are still unsure. There is nothing you need to rush right now.',
        confidenceNote: 'Low confidence is normal here. Let the structure build.',
        why: {
            whatsGoingOn: 'Early signals are appearing, but the foundation is not yet confirmed.',
            whatThatMeans: 'Smart money is starting to position quietly, before most people notice.',
            whyItFeelsThisWay: 'Most people are still cautious from recent losses, so the market moves hesitantly.',
            waveConnection: 'This is the beginning of Wave 1, where recoveries are rarely trusted right away.',
        },
    },
    2: {
        phase: 'Testing Patience',
        focus: 'Focus on preparation. This is not the time to rush exits.',
        explanation: 'The market is still testing patience. Corrections like this are part of every healthy cycle — they are not a reason to panic.',
        confidenceNote: 'Low confirmations mean we stay calm and wait.',
        why: {
            whatsGoingOn: 'Important decisions like regulation and infrastructure are still being worked out.',
            whatThatMeans: 'Large players are building quietly, but waiting before fully committing.',
            whyItFeelsThisWay: 'Uncertainty slows movement, which is why things feel quiet or frustrating right now.',
            waveConnection: 'This is normal for Wave 2, where the market tests patience before moving higher.',
        },
    },
    3: {
        phase: 'Momentum Building',
        focus: 'Momentum is building. Stay disciplined and follow your plan.',
        explanation: 'Things are starting to move. This is when gradual execution of your profit plan becomes meaningful. Stay close to what you planned — do not improvise.',
        confidenceNote: 'Confirmations are growing. Trust the process.',
        why: {
            whatsGoingOn: 'More participants are entering the market and confidence is growing visibly.',
            whatThatMeans: 'The earlier buildup is now starting to translate into real price movement.',
            whyItFeelsThisWay: 'Things start to feel exciting — that energy is real, but it can lead to rushed decisions.',
            waveConnection: 'Wave 3 is typically the strongest and most rewarding phase of a cycle.',
        },
    },
    4: {
        phase: 'Steady Progress',
        focus: 'Keep locking in gains steadily. Patience is still your edge here.',
        explanation: 'The market is moving sideways after a strong run. This feels slow — and that is intentional. Continue your plan and let it play out.',
        confidenceNote: 'Frustration is normal at this stage. Stay the course.',
        why: {
            whatsGoingOn: 'After a strong move, the market is taking a breath and settling into a new range.',
            whatThatMeans: 'Some early buyers are taking profits, which temporarily slows momentum.',
            whyItFeelsThisWay: 'Sideways movement can feel like progress has stopped — but this is healthy consolidation.',
            waveConnection: 'Wave 4 corrections are a natural pause before the final push of a cycle.',
        },
    },
    5: {
        phase: 'Late Stage',
        focus: 'Protect what you have built. This stage rewards discipline over greed.',
        explanation: 'Energy and excitement are high. But this is usually where things get risky quietly. Your job now is to protect what you have built.',
        confidenceNote: 'High confidence in markets often signals the end of a move.',
        why: {
            whatsGoingOn: 'Mainstream attention and excitement have reached their peak.',
            whatThatMeans: 'New buyers are arriving late, while informed participants are quietly reducing exposure.',
            whyItFeelsThisWay: 'Everything feels great — which is exactly when discipline matters most.',
            waveConnection: 'Wave 5 often ends without warning. The goal is to protect gains, not add more.',
        },
    },
};

// ─── Subtle feedback messages ─────────────────────────────────────────────────
const FEEDBACK = [
    "You're on track.",
    "Good — stay consistent.",
    "This is the right step.",
    "That's the discipline that matters.",
];

function getRandomFeedback() {
    return FEEDBACK[Math.floor(Math.random() * FEEDBACK.length)];
}

// ─── Step header ──────────────────────────────────────────────────────────────
function StepHeader({ number, icon: Icon, label, title }) {
    return (
        <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-full bg-golden/10 border border-golden/20 flex items-center justify-center flex-shrink-0">
                <Icon className="h-4 w-4 text-golden" />
            </div>
            <div>
                <div className="text-xs font-semibold text-golden/70 uppercase tracking-widest">Step {number} — {label}</div>
                <h3 className="text-base font-medium text-light">{title}</h3>
            </div>
        </div>
    );
}

// ─── Step wrapper with scroll-based prominence ────────────────────────────────
function StepSection({ children, index, activeStep }) {
    const ref = useRef(null);
    const isActive = activeStep === index;
    const isLater = activeStep < index;

    return (
        <motion.section
            ref={ref}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            style={{
                opacity: isLater ? 0.55 : 1,
                transition: 'opacity 0.4s ease',
            }}
        >
            {children}
        </motion.section>
    );
}

// ─── Feedback toast ───────────────────────────────────────────────────────────
function FeedbackToast({ message, visible }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 6 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2 text-xs text-golden/80 mt-3 px-1"
        >
            {visible && (
                <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-golden/60 flex-shrink-0" />
                    <span>{message}</span>
                </>
            )}
        </motion.div>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ExecuteFlow({ marketData, profitPlans = [] }) {
    const currentWave = marketData?.currentWave || 2;
    const trueCount = marketData?.trueCount || 0;
    const context = WAVE_CONTEXT[currentWave] || WAVE_CONTEXT[2];

    const [activeStep, setActiveStep] = useState(1);
    const [feedback, setFeedback] = useState({ visible: false, message: '' });
    const step1Ref = useRef(null);
    const step2Ref = useRef(null);
    const step3Ref = useRef(null);

    // Scroll-based active step detection
    useEffect(() => {
        const refs = [
            { ref: step1Ref, step: 1 },
            { ref: step2Ref, step: 2 },
            { ref: step3Ref, step: 3 },
        ];

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const found = refs.find(r => r.ref.current === entry.target);
                        if (found) setActiveStep(found.step);
                    }
                });
            },
            { threshold: 0.3 }
        );

        refs.forEach(({ ref }) => { if (ref.current) observer.observe(ref.current); });
        return () => observer.disconnect();
    }, []);

    const showFeedback = (msg) => {
        setFeedback({ visible: true, message: msg || getRandomFeedback() });
        setTimeout(() => setFeedback({ visible: false, message: '' }), 2800);
    };

    // Confidence
    const confidenceLabel = trueCount >= 5 ? 'Strong' : trueCount >= 3 ? 'Growing' : 'Low';
    const confidenceColor = trueCount >= 5 ? 'text-green-400' : trueCount >= 3 ? 'text-yellow-400' : 'text-muted';

    return (
        <div className="space-y-10">

            {/* ── Focus Card ─────────────────────────────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl px-6 py-5"
                style={{ background: 'rgba(242,184,75,0.06)', border: '1px solid rgba(242,184,75,0.15)' }}
            >
                <div className="text-xs font-semibold text-golden/60 uppercase tracking-widest mb-2">Your Focus Right Now</div>
                <p className="text-base text-light leading-relaxed font-light">{context.focus}</p>
                <p className="text-xs text-muted mt-2">{context.confidenceNote}</p>
            </motion.div>

            {/* ── Step progress ───────────────────────────────────────────── */}
            <div className="flex items-center gap-0">
                {[
                    { n: 1, label: 'Understand' },
                    { n: 2, label: 'Review' },
                    { n: 3, label: 'Act' },
                ].map(({ n, label }, i) => (
                    <div key={n} className="flex items-center flex-1">
                        <div className="flex flex-col items-center flex-1">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${
                                activeStep === n ? 'bg-golden text-cosmic-navy' :
                                activeStep > n ? 'bg-golden/25 text-golden' :
                                'bg-cosmic-navy-lighter text-muted'
                            }`}>{n}</div>
                            <span className={`text-xs mt-1.5 transition-colors duration-300 ${activeStep === n ? 'text-golden' : 'text-muted'}`}>{label}</span>
                        </div>
                        {i < 2 && (
                            <div className="flex-1 h-px mb-5 mx-1 transition-colors duration-300"
                                style={{ background: activeStep > n ? 'rgba(242,184,75,0.35)' : 'rgba(255,255,255,0.07)' }}
                            />
                        )}
                    </div>
                ))}
            </div>

            {/* ══════════════════════════════════════════════════════════════
                STEP 1: UNDERSTAND YOUR POSITION
            ══════════════════════════════════════════════════════════════ */}
            <section ref={step1Ref} style={{ opacity: activeStep >= 1 ? 1 : 0.5, transition: 'opacity 0.4s ease' }}>
                <StepHeader number={1} icon={Compass} label="Understand" title="Understand Your Position" />

                <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="p-5 space-y-4" style={{ background: 'var(--cosmic-navy-light)' }}>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-xl p-4" style={{ background: 'var(--cosmic-navy)' }}>
                                <div className="text-xs text-muted mb-1">Current Wave</div>
                                <div className="text-2xl font-semibold text-light">Wave {currentWave}</div>
                                <div className="text-xs text-golden mt-1">{context.phase}</div>
                            </div>
                            <div className="rounded-xl p-4" style={{ background: 'var(--cosmic-navy)' }}>
                                <div className="text-xs text-muted mb-1">Market Confidence</div>
                                <div className={`text-2xl font-semibold ${confidenceColor}`}>{confidenceLabel}</div>
                                <div className="text-xs text-muted mt-1">{trueCount} of 6 signals</div>
                            </div>
                        </div>
                        <div className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                            <p className="text-sm text-light leading-relaxed font-light">{context.explanation}</p>
                        </div>

                        {/* Why This Is Happening */}
                        <div className="pt-1">
                            <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'rgba(242,184,75,0.6)' }}>
                                Why This Is Happening
                            </div>
                            <div className="space-y-3">
                                {[
                                    { label: "What's going on", text: context.why.whatsGoingOn },
                                    { label: "What that means", text: context.why.whatThatMeans },
                                    { label: "Why the market feels this way", text: context.why.whyItFeelsThisWay },
                                    { label: "How this connects to the wave", text: context.why.waveConnection },
                                ].map(({ label, text }) => (
                                    <div key={label} className="flex gap-3">
                                        <div className="w-1 rounded-full flex-shrink-0 mt-1" style={{ background: 'rgba(242,184,75,0.25)', minHeight: '1rem' }} />
                                        <div>
                                            <div className="text-xs text-muted mb-0.5">{label}</div>
                                            <p className="text-xs leading-relaxed font-light" style={{ color: 'var(--text-light)' }}>{text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                <FeedbackToast message={feedback.message} visible={feedback.visible && activeStep === 1} />
            </section>

            {/* Soft divider */}
            <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.05)' }} />

            {/* ══════════════════════════════════════════════════════════════
                STEP 2: REVIEW YOUR PLAN
            ══════════════════════════════════════════════════════════════ */}
            <section
                ref={step2Ref}
                style={{ opacity: activeStep >= 2 ? 1 : 0.5, transition: 'opacity 0.4s ease' }}
            >
                <StepHeader number={2} icon={ClipboardList} label="Review" title="Review Your Plan" />
                <div onClick={() => showFeedback()}>
                    <PortfolioReview plans={profitPlans} currentWave={currentWave} />
                </div>
                <FeedbackToast message={feedback.message} visible={feedback.visible && activeStep === 2} />
            </section>

            {/* Soft divider */}
            <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.05)' }} />

            {/* ══════════════════════════════════════════════════════════════
                STEP 3: TAKE ACTION
            ══════════════════════════════════════════════════════════════ */}
            <section
                ref={step3Ref}
                style={{ opacity: activeStep >= 3 ? 1 : 0.5, transition: 'opacity 0.4s ease' }}
            >
                <StepHeader number={3} icon={Zap} label="Act" title="Take Action" />
                <div className="space-y-8" onClick={() => showFeedback()}>
                    <MyProfitPlan />
                    <div>
                        <div className="mb-4 px-1">
                            <div className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'rgba(242,184,75,0.7)' }}>
                                If this happens → do this
                            </div>
                            <p className="text-xs text-muted">Common situations and how to respond with calm and discipline.</p>
                        </div>
                        <ScenarioPlaybooks />
                    </div>
                </div>
                <FeedbackToast message={feedback.message} visible={feedback.visible && activeStep === 3} />
            </section>

            {/* Closing note */}
            <div className="text-center py-6">
                <p className="text-xs text-muted">Follow your plan — not your emotions.</p>
            </div>
        </div>
    );
}