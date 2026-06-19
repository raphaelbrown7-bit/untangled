import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, BookOpen, Clock, Shield, Target } from 'lucide-react';

const TODAY_ACTIONS = [
    { text: 'Review your current wave position before opening any trade', icon: Target, color: '#a855f7' },
    { text: 'Check your profit plan levels — are any targets close?', icon: CheckCircle2, color: '#4ade80' },
    { text: 'Read today\'s structural intelligence signal', icon: BookOpen, color: '#60a5fa' },
    { text: 'Confirm you are in Balanced or Accumulation mode today', icon: Shield, color: '#4ade80' },
    { text: 'Write one sentence about how you feel right now', icon: Clock, color: '#facc15' },
];

const DISCIPLINE_CARDS = [
    {
        title: 'Today\'s Reminder',
        body: 'You are in Wave 2. This phase is designed to shake you out. Hold your structure.',
        color: '#a855f7',
        bg: 'rgba(168,85,247,0.08)',
        border: 'rgba(168,85,247,0.2)',
    },
    {
        title: 'Accumulation Focus',
        body: 'Small, consistent positions beat trying to time the exact bottom. DCA beats panic.',
        color: '#4ade80',
        bg: 'rgba(74,222,128,0.06)',
        border: 'rgba(74,222,128,0.18)',
    },
    {
        title: 'Risk Reminder',
        body: 'Never deploy more than you planned. Capital preservation survives every market.',
        color: '#fb923c',
        bg: 'rgba(251,146,60,0.06)',
        border: 'rgba(251,146,60,0.18)',
    },
];

const RECOMMENDED_LESSON = {
    title: 'Understanding Wave 2 Psychology',
    description: 'Learn why Wave 2 is the most psychologically difficult phase — and how to navigate it with calm.',
    duration: '8 min read',
    tag: 'Recommended for you',
    color: '#a855f7',
};

export default function TodayActionPlan() {
    const [checked, setChecked] = useState({});
    const toggle = (i) => setChecked(p => ({ ...p, [i]: !p[i] }));
    const doneCount = Object.values(checked).filter(Boolean).length;

    return (
        <div style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif', marginBottom: '1.5rem' }}>

            {/* Header */}
            <div style={{ marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', color: '#a855f7', marginBottom: '0.2rem' }}>TODAY'S ACTION PLAN</div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>Structure your session before you act.</div>
            </div>

            {/* Progress + checklist */}
            <div style={{
                background: 'rgba(10,10,20,0.55)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
                border: '1px solid rgba(255,255,255,0.08)', borderRadius: '1.25rem', padding: '1.25rem',
                marginBottom: '1rem',
            }}>
                {/* Progress bar */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'white' }}>Daily Checklist</span>
                    <span style={{ fontSize: '0.75rem', color: '#a855f7', fontWeight: 600 }}>{doneCount}/{TODAY_ACTIONS.length} done</span>
                </div>
                <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.07)', borderRadius: 999, marginBottom: '1rem', overflow: 'hidden' }}>
                    <motion.div
                        animate={{ width: `${(doneCount / TODAY_ACTIONS.length) * 100}%` }}
                        transition={{ duration: 0.4 }}
                        style={{ height: '100%', background: 'linear-gradient(90deg, #7c3aed, #a855f7)', borderRadius: 999 }}
                    />
                </div>

                {/* Action items */}
                {TODAY_ACTIONS.map((item, i) => {
                    const Icon = item.icon;
                    const done = checked[i];
                    return (
                        <motion.div
                            key={i}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => toggle(i)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '0.75rem',
                                padding: '0.75rem 0',
                                borderBottom: i < TODAY_ACTIONS.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                                cursor: 'pointer',
                            }}
                        >
                            <div style={{
                                width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                background: done ? item.color : 'transparent',
                                border: done ? `1.5px solid ${item.color}` : '1.5px solid rgba(255,255,255,0.18)',
                                transition: 'all 0.2s',
                            }}>
                                {done && <span style={{ fontSize: 11, color: 'white', fontWeight: 700 }}>✓</span>}
                            </div>
                            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Icon size={13} color={done ? 'rgba(255,255,255,0.25)' : item.color} strokeWidth={1.8} style={{ flexShrink: 0 }}/>
                                <span style={{
                                    fontSize: '0.82rem', lineHeight: 1.4,
                                    color: done ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.82)',
                                    textDecoration: done ? 'line-through' : 'none',
                                    transition: 'all 0.2s',
                                }}>{item.text}</span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Discipline cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1rem' }}>
                {DISCIPLINE_CARDS.map((c, i) => (
                    <div key={i} style={{
                        background: c.bg, border: `1px solid ${c.border}`,
                        borderRadius: '1rem', padding: '1rem',
                    }}>
                        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: c.color, marginBottom: '0.4rem', letterSpacing: '0.04em' }}>{c.title}</div>
                        <div style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.55 }}>{c.body}</div>
                    </div>
                ))}
            </div>

            {/* Recommended lesson */}
            <div style={{
                background: 'rgba(10,10,20,0.55)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
                border: '1px solid rgba(168,85,247,0.2)', borderRadius: '1rem', padding: '1rem 1.25rem',
                display: 'flex', alignItems: 'center', gap: '1rem',
            }}>
                <div style={{
                    width: 42, height: 42, borderRadius: '0.75rem', flexShrink: 0,
                    background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <BookOpen size={18} color="#a855f7" strokeWidth={1.8}/>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.62rem', fontWeight: 700, color: '#a855f7', letterSpacing: '0.06em', marginBottom: '0.2rem' }}>
                        {RECOMMENDED_LESSON.tag.toUpperCase()}
                    </div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'white', marginBottom: '0.2rem' }}>{RECOMMENDED_LESSON.title}</div>
                    <div style={{ fontSize: '0.74rem', color: 'rgba(255,255,255,0.38)' }}>{RECOMMENDED_LESSON.description}</div>
                </div>
                <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.3rem' }}>
                    <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Clock size={11}/> {RECOMMENDED_LESSON.duration}
                    </div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#a855f7' }}>Read now →</div>
                </div>
            </div>
        </div>
    );
}