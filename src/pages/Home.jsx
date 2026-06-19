import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, BookOpen, Zap, BarChart2, CheckCircle2, Clock, TrendingUp, Shield, Target } from 'lucide-react';
import PlaceholderModal from '@/components/modals/PlaceholderModal';
import LessonModal from '@/components/modals/LessonModal';
import CompactWaveChart from '@/components/CompactWaveChart';

const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';

// ── Wave steps ──────────────────────────────────────────────────────────────
const WAVE_STEPS = [
    { num: 1, label: 'Accumulation'    },
    { num: 2, label: 'Momentum',  active: true },
    { num: 3, label: 'Expansion'       },
    { num: 4, label: 'Late Stage'      },
    { num: 5, label: 'Distribution'    },
];

// ── Learning path stages ─────────────────────────────────────────────────────
const LEARNING_PATH = [
    {
        step: 1, emoji: '🧭', title: 'Understand the Market',
        desc: 'Learn how cycles work and where we are now.',
        tag: 'Start here', tagColor: '#4ade80',
        href: '/ProDashboard#dashboard',
        status: 'done',
    },
    {
        step: 2, emoji: '📚', title: 'Learn the Basics',
        desc: 'Crypto fundamentals, wave psychology, and terminology.',
        tag: 'In Progress', tagColor: '#a855f7',
        href: '/ProDashboard#learn',
        status: 'active',
    },
    {
        step: 3, emoji: '⚡', title: 'Build Your Plan',
        desc: 'Create a profit plan, define your exits, set targets.',
        tag: 'Up next', tagColor: '#60a5fa',
        href: '/ProDashboard#execute',
        status: 'next',
    },
    {
        step: 4, emoji: '📊', title: 'Review & Improve',
        desc: 'Track your progress, reflect, and strengthen your edge.',
        tag: 'Locked', tagColor: '#6b7280',
        href: '/ProDashboard#review',
        status: 'locked',
    },
];

// ── Today checklist ─────────────────────────────────────────────────────────
const TODAY_STEPS = [
    { icon: Target,    text: 'Check your wave position',     done: true  },
    { icon: BookOpen,  text: 'Read one lesson today',        done: true  },
    { icon: Shield,    text: 'Review your profit plan',      done: false },
    { icon: TrendingUp, text: 'Log your emotional check-in', done: false },
];

// ── Quick links ──────────────────────────────────────────────────────────────
const QUICK_LINKS = [
    { emoji: '📖', label: 'Learn',    href: '/ProDashboard#learn'     },
    { emoji: '⚡', label: 'Act',      href: '/ProDashboard#execute'   },
    { emoji: '🛠️', label: 'Tools',    href: '/Tools'                  },
    { emoji: '📊', label: 'Review',   href: '/ProDashboard#review'    },
    { emoji: '🎯', label: 'Tracker Soon',  href: '/Tracker' },
];

const BOTTOM_NAV = [
    { emoji: '🏠', label: 'Home',   href: '/',                       active: true  },
    { emoji: '📖', label: 'Learn',  href: '/ProDashboard#learn',     active: false },
    { emoji: '⚡', label: 'Act',    href: '/ProDashboard#execute',   active: false },
    { emoji: '📊', label: 'Review', href: '/ProDashboard#review',    active: false },
    { emoji: '🎯', label: 'Soon',   href: '/Tracker',                active: false },
];



export default function Home() {
    const [modal, setModal] = useState(null);
    const [lessonModal, setLessonModal] = useState(null);
    const doneCount = TODAY_STEPS.filter(s => s.done).length;

    return (
        <div style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80)',
            backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed',
            minHeight: '100vh', fontFamily: ff, color: 'white',
            paddingBottom: 90, position: 'relative',
        }}>
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(55,10,130,0.45)', mixBlendMode: 'color', zIndex: 0, pointerEvents: 'none' }} />
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(4,5,30,0.72)',   mixBlendMode: 'multiply', zIndex: 0, pointerEvents: 'none' }} />
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(2,2,15,0.52)',   mixBlendMode: 'multiply', zIndex: 0, pointerEvents: 'none' }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
                {modal      && <PlaceholderModal type={modal} onClose={() => setModal(null)} />}
                {lessonModal && <LessonModal lessonNum={lessonModal} onClose={() => setLessonModal(null)} />}

                {/* ── HEADER ──────────────────────────────────────────────── */}
                <div style={{ padding: '28px 20px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                        <h1 style={{ fontSize: 22, fontWeight: 800, color: 'white', margin: 0, lineHeight: 1.2 }}>Good morning 👋</h1>
                        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.42)', margin: '4px 0 0' }}>Your structured path to market clarity.</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: 20, padding: '7px 12px', display: 'flex', alignItems: 'center', gap: 5 }}>
                            <span style={{ fontSize: 14 }}>🔥</span>
                            <span style={{ fontWeight: 700, color: '#f59e0b', fontSize: 14 }}>12</span>
                            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.38)' }}>days</span>
                        </div>
                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: 'white' }}>R</div>
                    </div>
                </div>

                {/* ── CONTENT ─────────────────────────────────────────────── */}
                <div style={{ maxWidth: 520, margin: '0 auto', padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>

                    {/* ── CARD 1: WHERE ARE WE — compact market pulse ─────── */}
                    <Link to="/ProDashboard#dashboard" style={{ textDecoration: 'none' }}>
                        <motion.div whileHover={{ y: -1 }} style={{
                            background: 'rgba(10,10,20,0.65)', backdropFilter: 'blur(6px)',
                            border: '1px solid rgba(168,85,247,0.25)', borderRadius: 16, padding: '16px 18px',
                            display: 'flex', flexDirection: 'column', gap: 12,
                        }}>
                            {/* Top row */}
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div>
                                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', color: '#a855f7', marginBottom: 4 }}>MARKET POSITION</div>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                                        <span style={{ fontSize: 28, fontWeight: 900, color: '#f59e0b', lineHeight: 1 }}>W2 → W3</span>
                                        <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>Early Wave 3 Entry</span>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.2)', borderRadius: 999, padding: '4px 10px' }}>
                                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 5px #4ade80' }}/>
                                    <span style={{ fontSize: 10, fontWeight: 700, color: '#4ade80' }}>LIVE</span>
                                </div>
                            </div>

                            {/* Wave chart */}
                            <div style={{ width: '100%', paddingTop: 8 }}>
                                <CompactWaveChart height={52} width={320} />
                            </div>

                            {/* Wave context */}
                            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
                                {/* Current state */}
                                <div style={{ display: 'flex', gap: 10 }}>
                                    <div style={{ width: 3, borderRadius: 99, background: '#f59e0b', flexShrink: 0 }} />
                                    <div>
                                        <div style={{ fontSize: 10, fontWeight: 700, color: '#f59e0b', letterSpacing: '0.08em', marginBottom: 3 }}>WHERE WE ARE — W2→W3 TRANSITION</div>
                                        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', lineHeight: 1.55 }}>
                                            Wave 2 correction is completing. Institutions accumulating quietly while public sentiment stays uncertain. The structure is setting up — but not confirmed yet.
                                        </div>
                                    </div>
                                </div>
                                {/* Confirmations needed */}
                                <div style={{ display: 'flex', gap: 10 }}>
                                    <div style={{ width: 3, borderRadius: 99, background: '#8b5cf6', flexShrink: 0 }} />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: 10, fontWeight: 700, color: '#8b5cf6', letterSpacing: '0.08em', marginBottom: 6 }}>3 CONFIRMATIONS NEEDED FOR WAVE 3</div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                                            {[
                                                { label: 'Volume expansion on breakout', done: false },
                                                { label: 'Higher high above W1 peak', done: false },
                                                { label: 'Narrative + institutional signal aligned', done: false },
                                            ].map((c, i) => (
                                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                                                    <div style={{ width: 16, height: 16, borderRadius: '50%', border: '1.5px solid rgba(139,92,246,0.4)', background: 'rgba(139,92,246,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                        <span style={{ fontSize: 8, color: 'rgba(139,92,246,0.5)' }}>{i + 1}</span>
                                                    </div>
                                                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{c.label}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                {/* What's next */}
                                <div style={{ display: 'flex', gap: 10 }}>
                                    <div style={{ width: 3, borderRadius: 99, background: '#10b981', flexShrink: 0 }} />
                                    <div>
                                        <div style={{ fontSize: 10, fontWeight: 700, color: '#10b981', letterSpacing: '0.08em', marginBottom: 3 }}>WHEN CONFIRMED — WAVE 3</div>
                                        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', lineHeight: 1.55 }}>
                                            Wave 3 is the strongest move — broad participation, rising volume, narrative strength. Have your profit plan set before it begins, not after.
                                        </div>
                                    </div>
                                </div>
                                {/* Action nudge */}
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.18)', borderRadius: 10, padding: '8px 12px' }}>
                                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>Is your profit plan ready?</span>
                                    <Link to="/ProDashboard#execute" style={{ fontSize: 11, fontWeight: 700, color: '#10b981', textDecoration: 'none' }}>Set it now →</Link>
                                </div>
                            </div>
                        </motion.div>
                    </Link>

                    {/* ── CARD 2: YOUR LEARNING PATH ──────────────────────── */}
                    <div style={{
                        background: 'rgba(10,10,20,0.65)', backdropFilter: 'blur(6px)',
                        border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '16px 18px',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', color: '#a855f7' }}>YOUR LEARNING PATH</div>
                            <Link to="/ProDashboard#learn" style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>See all →</Link>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            {LEARNING_PATH.map((item, i) => {
                                const isDone   = item.status === 'done';
                                const isActive = item.status === 'active';
                                const isLocked = item.status === 'locked';

                                return (
                                    <div key={i} style={{ display: 'flex', alignItems: 'stretch', gap: 0 }}>
                                        {/* Left: connector line + circle */}
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 32, flexShrink: 0 }}>
                                            <div style={{
                                                width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                                                background: isDone ? '#4ade80' : isActive ? '#a855f7' : 'transparent',
                                                border: isDone ? '2px solid #4ade80' : isActive ? '2px solid #a855f7' : '2px solid rgba(255,255,255,0.15)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontSize: 11, fontWeight: 800, color: 'white',
                                                boxShadow: isActive ? '0 0 10px rgba(168,85,247,0.4)' : 'none',
                                            }}>
                                                {isDone ? '✓' : item.step}
                                            </div>
                                            {i < LEARNING_PATH.length - 1 && (
                                                <div style={{ width: 1.5, flex: 1, minHeight: 12, background: isDone ? 'rgba(74,222,128,0.3)' : 'rgba(255,255,255,0.08)', margin: '2px 0' }}/>
                                            )}
                                        </div>

                                        {/* Right: content */}
                                        <Link
                                            to={isLocked ? '#' : item.href}
                                            style={{ textDecoration: 'none', flex: 1, paddingBottom: i < LEARNING_PATH.length - 1 ? 10 : 0 }}
                                        >
                                            <motion.div
                                                whileTap={isLocked ? {} : { scale: 0.99 }}
                                                style={{
                                                    display: 'flex', alignItems: 'center', gap: 10,
                                                    background: isActive ? 'rgba(168,85,247,0.1)' : 'transparent',
                                                    border: isActive ? '1px solid rgba(168,85,247,0.2)' : '1px solid transparent',
                                                    borderRadius: 10, padding: '8px 10px',
                                                    opacity: isLocked ? 0.45 : 1,
                                                    cursor: isLocked ? 'not-allowed' : 'pointer',
                                                }}
                                            >
                                                <span style={{ fontSize: 18 }}>{item.emoji}</span>
                                                <div style={{ flex: 1, minWidth: 0 }}>
                                                    <div style={{ fontSize: 13, fontWeight: 700, color: isLocked ? 'rgba(255,255,255,0.5)' : 'white', lineHeight: 1.2, marginBottom: 2 }}>{item.title}</div>
                                                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.38)', lineHeight: 1.4 }}>{item.desc}</div>
                                                </div>
                                                <span style={{
                                                    fontSize: 9, fontWeight: 700, letterSpacing: '0.05em',
                                                    color: item.tagColor, background: `${item.tagColor}18`,
                                                    border: `1px solid ${item.tagColor}35`,
                                                    borderRadius: 999, padding: '2px 7px', whiteSpace: 'nowrap',
                                                }}>{item.tag}</span>
                                            </motion.div>
                                        </Link>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* ── CARD 3: TODAY'S CHECKLIST + MINDSET (2-col) ─────── */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        {/* Today's checklist */}
                        <div style={{
                            background: 'rgba(10,10,20,0.65)', backdropFilter: 'blur(6px)',
                            border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '14px 14px',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: '#f59e0b' }}>TODAY</div>
                                <span style={{ fontSize: 10, color: '#a855f7', fontWeight: 700 }}>{doneCount}/{TODAY_STEPS.length}</span>
                            </div>
                            <div style={{ width: '100%', height: 3, background: 'rgba(255,255,255,0.07)', borderRadius: 999, marginBottom: 10, overflow: 'hidden' }}>
                                <motion.div animate={{ width: `${(doneCount / TODAY_STEPS.length) * 100}%` }}
                                    style={{ height: '100%', background: 'linear-gradient(90deg,#7c3aed,#a855f7)', borderRadius: 999 }}/>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                                {TODAY_STEPS.map((s, i) => {
                                    const Icon = s.icon;
                                    return (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                                            <div style={{
                                                width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
                                                background: s.done ? '#4ade80' : 'transparent',
                                                border: s.done ? '1.5px solid #4ade80' : '1.5px solid rgba(255,255,255,0.2)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            }}>
                                                {s.done && <span style={{ fontSize: 9, color: 'white', fontWeight: 800 }}>✓</span>}
                                            </div>
                                            <span style={{ fontSize: 11, color: s.done ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.72)', textDecoration: s.done ? 'line-through' : 'none', lineHeight: 1.3 }}>{s.text}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Mindset card */}
                        <div style={{
                            background: 'rgba(10,10,20,0.65)', backdropFilter: 'blur(6px)',
                            border: '1px solid rgba(168,85,247,0.2)', borderRadius: 14, padding: '14px 14px',
                            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                        }}>
                            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: '#a855f7', marginBottom: 10 }}>MINDSET</div>
                            <p style={{ fontSize: 14, fontWeight: 800, color: 'white', lineHeight: 1.45, margin: '0 0 10px', flex: 1 }}>
                                Markets test patience.<br/>Time rewards discipline.
                            </p>
                            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.38)', margin: 0, lineHeight: 1.5 }}>
                                Protect your plan.<br/>Protect your future.
                            </p>
                            <div style={{ marginTop: 12, width: 24, height: 24, borderRadius: '50%', background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>
                                ♥
                            </div>
                        </div>
                    </div>

                    {/* ── CARD 4: STRUCTURAL SIGNALS — compact 2x2 ─────────── */}
                    <div style={{
                        background: 'rgba(10,10,20,0.65)', backdropFilter: 'blur(6px)',
                        border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '16px 18px',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', color: '#a855f7' }}>STRUCTURAL SIGNALS</div>
                            <Link to="/ProDashboard#dashboard" style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>Full view →</Link>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                            {[
                                { label: 'ETF Inflows',      value: '↑ Rising',    note: 'Inst. confidence',  color: '#4ade80' },
                                { label: 'Stablecoin Supply', value: '↑ Expanding', note: 'Capital returning',  color: '#4ade80' },
                                { label: 'Retail Leverage',   value: '⚠ Elevated', note: 'Short-term caution', color: '#fb923c' },
                                { label: 'On-Chain Accum.',   value: '↑ Ongoing',  note: 'LT holders buying',  color: '#a855f7' },
                            ].map((s, i) => (
                                <div key={i} style={{
                                    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                                    borderRadius: 10, padding: '10px 12px',
                                }}>
                                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginBottom: 3 }}>{s.label}</div>
                                    <div style={{ fontSize: 13, fontWeight: 700, color: s.color, marginBottom: 2 }}>{s.value}</div>
                                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>{s.note}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── CARD 5: QUICK REVIEW + ACTIONS (2-col) ──────────── */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        {/* Daily review */}
                        <Link to="/ProDashboard#review" style={{ textDecoration: 'none' }}>
                            <motion.div whileHover={{ y: -1 }} style={{
                                background: 'rgba(10,10,20,0.65)', backdropFilter: 'blur(6px)',
                                border: '1px solid rgba(59,130,246,0.2)', borderRadius: 14, padding: '14px',
                                display: 'flex', flexDirection: 'column', height: '100%',
                            }}>
                                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: '#60a5fa', marginBottom: 8 }}>DAILY REVIEW</div>
                                <div style={{ fontSize: 22, marginBottom: 6 }}>📋</div>
                                <div style={{ fontSize: 13, fontWeight: 700, color: 'white', marginBottom: 4 }}>How did you do yesterday?</div>
                                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.38)', lineHeight: 1.4, flex: 1 }}>Reflect. Learn. Improve.</div>
                                <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <span style={{ fontSize: 11, fontWeight: 700, color: '#60a5fa' }}>Start →</span>
                                    <Clock size={10} color="#60a5fa"/>
                                    <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.28)' }}>2 min</span>
                                </div>
                            </motion.div>
                        </Link>

                        {/* Recommended lesson */}
                        <motion.div
                            whileHover={{ y: -1 }}
                            onClick={() => setLessonModal(8)}
                            style={{
                                background: 'rgba(10,10,20,0.65)', backdropFilter: 'blur(6px)',
                                border: '1px solid rgba(168,85,247,0.2)', borderRadius: 14, padding: '14px',
                                display: 'flex', flexDirection: 'column', cursor: 'pointer',
                            }}>
                            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: '#a855f7', marginBottom: 8 }}>LESSON</div>
                            <div style={{ fontSize: 22, marginBottom: 6 }}>🧠</div>
                            <div style={{ fontSize: 13, fontWeight: 700, color: 'white', marginBottom: 4, lineHeight: 1.3 }}>Execute Without Emotion</div>
                            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.38)', lineHeight: 1.4, flex: 1 }}>Master discipline. Follow your plan.</div>
                            <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
                                <span style={{ fontSize: 11, fontWeight: 700, color: '#a855f7' }}>Continue →</span>
                                <span style={{ fontSize: 9, color: '#a855f7', background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.25)', borderRadius: 999, padding: '1px 6px' }}>67%</span>
                            </div>
                        </motion.div>
                    </div>

                    {/* ── CARD 6: QUICK ACCESS NAV ─────────────────────────── */}
                    <div style={{ display: 'flex', gap: 8 }}>
                        {QUICK_LINKS.map((item, i) => (
                            <Link key={i} to={item.href} style={{ textDecoration: 'none', flex: 1 }}>
                                <motion.div whileHover={{ y: -2 }} style={{
                                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
                                    padding: '12px 4px', borderRadius: 12,
                                    background: 'rgba(10,10,20,0.65)', backdropFilter: 'blur(6px)',
                                    border: '1px solid rgba(255,255,255,0.07)',
                                }}>
                                    <span style={{ fontSize: 20 }}>{item.emoji}</span>
                                    <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>{item.label}</div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>

                </div>
            </div>

            {/* ── BOTTOM NAV ─────────────────────────────────────────────── */}
            <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50, background: 'rgba(7,8,22,0.92)', backdropFilter: 'blur(16px)', borderTop: '1px solid rgba(255,255,255,0.07)', padding: '10px 0 calc(10px + env(safe-area-inset-bottom))', display: 'flex' }}>
                {BOTTOM_NAV.map(item => (
                    <Link key={item.label} to={item.href} style={{ textDecoration: 'none', flex: 1 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                            <span style={{ fontSize: 18 }}>{item.emoji}</span>
                            <span style={{ fontSize: 10, fontWeight: item.active ? 700 : 400, color: item.active ? '#a855f7' : 'rgba(255,255,255,0.3)' }}>{item.label}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
