import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, ChevronRight } from 'lucide-react';

const SIGNALS = [
    {
        event: 'ETF inflows rising',
        implication: 'Institutional confidence increasing',
        detail: 'Capital is entering crypto markets through regulated vehicles — a sign that smart money is positioning ahead of the next cycle phase.',
        label: 'expansion',
        direction: 'up',
    },
    {
        event: 'Stablecoin liquidity expanding',
        implication: 'Capital returning to markets',
        detail: 'Stablecoin supply growth signals that investors are preparing dry powder for deployment. Historically precedes price expansion.',
        label: 'positive',
        direction: 'up',
    },
    {
        event: 'Retail leverage overheating',
        implication: 'Caution increasing short-term',
        detail: 'Elevated funding rates and open interest in retail derivatives suggest short-term positioning is crowded. Does not change long-term structure.',
        label: 'caution',
        direction: 'neutral',
    },
    {
        event: 'On-chain accumulation continuing',
        implication: 'Long-term holders adding positions',
        detail: 'Wallet data shows continued accumulation by long-term holder cohorts. Short-term volatility does not affect this behavior.',
        label: 'positive',
        direction: 'up',
    },
    {
        event: 'Macro uncertainty persisting',
        implication: 'Defensive positioning warranted',
        detail: 'Rate expectations and global liquidity remain uncertain. This creates noise but does not invalidate the structural cycle position.',
        label: 'defensive',
        direction: 'down',
    },
];

const LABEL_CONFIG = {
    expansion:  { color: '#a855f7', bg: 'rgba(168,85,247,0.12)',  border: 'rgba(168,85,247,0.25)' },
    positive:   { color: '#4ade80', bg: 'rgba(74,222,128,0.1)',   border: 'rgba(74,222,128,0.22)' },
    caution:    { color: '#fb923c', bg: 'rgba(251,146,60,0.1)',   border: 'rgba(251,146,60,0.22)' },
    neutral:    { color: '#60a5fa', bg: 'rgba(96,165,250,0.1)',   border: 'rgba(96,165,250,0.22)' },
    defensive:  { color: '#facc15', bg: 'rgba(250,204,21,0.1)',   border: 'rgba(250,204,21,0.22)' },
};

const DIR_ICON = {
    up:      { Icon: TrendingUp,   color: '#4ade80' },
    down:    { Icon: TrendingDown, color: '#fb923c' },
    neutral: { Icon: Minus,       color: '#60a5fa' },
};

export default function StructuralIntelligenceFeed() {
    const [expanded, setExpanded] = useState(null);

    return (
        <div style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif', marginBottom: '1.5rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <div>
                    <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', color: '#a855f7', marginBottom: '0.2rem' }}>STRUCTURAL INTELLIGENCE</div>
                    <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>Market events translated into meaning</div>
                </div>
                <div style={{
                    display: 'flex', alignItems: 'center', gap: '0.35rem',
                    background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.2)',
                    borderRadius: '999px', padding: '0.25rem 0.7rem',
                }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80' }}/>
                    <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#4ade80', letterSpacing: '0.05em' }}>LIVE</span>
                </div>
            </div>

            {/* Signal cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {SIGNALS.map((s, i) => {
                    const cfg = LABEL_CONFIG[s.label] || LABEL_CONFIG.neutral;
                    const dir = DIR_ICON[s.direction] || DIR_ICON.neutral;
                    const DirIcon = dir.Icon;
                    const isOpen = expanded === i;

                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.06 }}
                            onClick={() => setExpanded(isOpen ? null : i)}
                            style={{
                                background: 'rgba(10,10,20,0.55)',
                                backdropFilter: 'blur(6px)',
                                WebkitBackdropFilter: 'blur(6px)',
                                border: `1px solid ${isOpen ? cfg.border : 'rgba(255,255,255,0.07)'}`,
                                borderRadius: '0.875rem',
                                padding: '0.9rem 1.1rem',
                                cursor: 'pointer',
                                transition: 'border 0.2s',
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                {/* Direction icon */}
                                <div style={{ width: 32, height: 32, borderRadius: '0.5rem', background: cfg.bg, border: `1px solid ${cfg.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <DirIcon size={15} color={dir.color} strokeWidth={2.5}/>
                                </div>

                                {/* Text */}
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'white', marginBottom: '0.18rem' }}>{s.event}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.42)', lineHeight: 1.4 }}>
                                        → {s.implication}
                                    </div>
                                </div>

                                {/* Label + arrow */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                                    <span style={{
                                        fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.06em',
                                        color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}`,
                                        borderRadius: '999px', padding: '0.2rem 0.55rem',
                                        textTransform: 'uppercase',
                                    }}>{s.label}</span>
                                    <ChevronRight
                                        size={14}
                                        color="rgba(255,255,255,0.25)"
                                        style={{ transform: isOpen ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }}
                                    />
                                </div>
                            </div>

                            {/* Expanded detail */}
                            {isOpen && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    style={{ overflow: 'hidden' }}
                                >
                                    <div style={{
                                        marginTop: '0.75rem', paddingTop: '0.75rem',
                                        borderTop: '1px solid rgba(255,255,255,0.06)',
                                        fontSize: '0.79rem', color: 'rgba(255,255,255,0.52)', lineHeight: 1.65,
                                    }}>
                                        {s.detail}
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    );
                })}
            </div>

            {/* Footer note */}
            <div style={{ marginTop: '0.85rem', fontSize: '0.7rem', color: 'rgba(255,255,255,0.22)', textAlign: 'center' }}>
                Intelligence signals are structural, not trade recommendations.
            </div>
        </div>
    );
}