import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Sparkles, ExternalLink, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';

const CYCLE_LABELS = {
    infrastructure: { label: 'Infrastructure Phase', color: '#60a5fa', bg: 'rgba(96,165,250,0.1)' },
    deployment: { label: 'Deployment Phase', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    liquidity: { label: 'Liquidity Phase', color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
};

function YouTubeIcon() {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="#FF0000">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
    );
}

function ResourceCard({ rec, index }) {
    const searchUrl = `${rec.url}/search?query=${encodeURIComponent(rec.search_query || '')}`;
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            style={{
                background: '#111020',
                border: '1px solid rgba(139,92,246,0.18)',
                borderRadius: '0.875rem',
                padding: '1rem 1.1rem',
                display: 'flex', flexDirection: 'column', gap: '0.6rem',
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <div style={{ width: 28, height: 28, borderRadius: '0.45rem', background: 'rgba(255,0,0,0.1)', border: '1px solid rgba(255,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <YouTubeIcon />
                    </div>
                    <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'white' }}>{rec.name}</span>
                </div>
                <span style={{ fontSize: '0.58rem', fontWeight: 700, padding: '0.2rem 0.55rem', borderRadius: 999, background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.28)', color: '#a78bfa', whiteSpace: 'nowrap' }}>
                    {rec.tag}
                </span>
            </div>

            {/* Why now */}
            <div style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.13)', borderRadius: '0.6rem', padding: '0.55rem 0.75rem' }}>
                <div style={{ fontSize: '0.56rem', fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(139,92,246,0.65)', marginBottom: '0.2rem' }}>WHY RIGHT NOW</div>
                <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.52)', lineHeight: 1.55, margin: 0 }}>{rec.why_now}</p>
            </div>

            {/* Search suggestion */}
            {rec.search_query && (
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)', fontStyle: 'italic' }}>
                    Search: "{rec.search_query}"
                </div>
            )}

            <div style={{ display: 'flex', gap: '0.5rem' }}>
                <a
                    href={rec.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.42rem 0.9rem', borderRadius: '0.55rem', background: 'transparent', border: '1px solid rgba(139,92,246,0.32)', color: '#a78bfa', fontSize: '0.73rem', fontWeight: 600, textDecoration: 'none', transition: 'all 0.15s' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(139,92,246,0.12)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                >
                    <YouTubeIcon /> Visit Channel
                </a>
                {rec.search_query && (
                    <a
                        href={searchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.42rem 0.9rem', borderRadius: '0.55rem', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.45)', fontSize: '0.73rem', fontWeight: 600, textDecoration: 'none', transition: 'all 0.15s' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                    >
                        <ExternalLink size={11} /> Search Now
                    </a>
                )}
            </div>
        </motion.div>
    );
}

export default function ContextualResources() {
    const [open, setOpen] = useState(false);
    const [refetchKey, setRefetchKey] = useState(0);

    const { data, isLoading, isError } = useQuery({
        queryKey: ['contextualResources', refetchKey],
        queryFn: () => base44.functions.invoke('getContextualResources', {}),
        staleTime: 1000 * 60 * 30, // 30 min cache
        enabled: open,
        select: (res) => res.data,
    });

    const cycleInfo = data?.cycle_stage ? CYCLE_LABELS[data.cycle_stage] : null;

    return (
        <div style={{ fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif' }}>
            {/* Header toggle */}
            <button
                onClick={() => setOpen(o => !o)}
                style={{
                    width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.2)',
                    borderRadius: open ? '0.875rem 0.875rem 0 0' : '0.875rem',
                    padding: '0.9rem 1.15rem', cursor: 'pointer', transition: 'all 0.15s',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Sparkles size={15} color="#a78bfa" />
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'rgba(255,255,255,0.85)' }}>
                        What to Watch Right Now
                    </span>
                    <span style={{ fontSize: '0.6rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: 999, background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.35)', color: '#c4b5fd' }}>
                        AI Curated
                    </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {open && (
                        <button
                            onClick={(e) => { e.stopPropagation(); setRefetchKey(k => k + 1); }}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.3)', padding: '0.15rem' }}
                            title="Refresh"
                        >
                            <RefreshCw size={13} />
                        </button>
                    )}
                    {open ? <ChevronUp size={15} color="rgba(255,255,255,0.4)" /> : <ChevronDown size={15} color="rgba(255,255,255,0.4)" />}
                </div>
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        style={{ overflow: 'hidden', border: '1px solid rgba(139,92,246,0.2)', borderTop: 'none', borderRadius: '0 0 0.875rem 0.875rem' }}
                    >
                        <div style={{ padding: '1rem', background: '#0d0b1e' }}>
                            {isLoading && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Sparkles size={12} color="#a78bfa" />
                                        Curating based on current market conditions...
                                    </div>
                                    {[0,1,2].map(i => (
                                        <div key={i} style={{ height: 110, borderRadius: '0.875rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', animation: 'pulse 1.5s infinite' }} />
                                    ))}
                                </div>
                            )}

                            {isError && (
                                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', textAlign: 'center', padding: '1rem 0' }}>
                                    Couldn't load recommendations right now. Try again shortly.
                                </div>
                            )}

                            {data && !isLoading && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    {/* Context banner */}
                                    {(cycleInfo || data.market_context_summary) && (
                                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.25rem', alignItems: 'flex-start' }}>
                                            {cycleInfo && (
                                                <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '0.22rem 0.65rem', borderRadius: 999, background: cycleInfo.bg, border: `1px solid ${cycleInfo.color}35`, color: cycleInfo.color }}>
                                                    {cycleInfo.label}
                                                </span>
                                            )}
                                            {data.market_context_summary && (
                                                <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.38)', margin: 0, lineHeight: 1.55, flex: 1 }}>
                                                    {data.market_context_summary}
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    {data.recommendations?.map((rec, i) => (
                                        <ResourceCard key={rec.name} rec={rec} index={i} />
                                    ))}

                                    <p style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)', margin: '0.25rem 0 0', fontStyle: 'italic', textAlign: 'right' }}>
                                        Updated based on current market conditions
                                    </p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}