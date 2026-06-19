/**
 * BUTTON MAP — PlaceholderModal
 * Used for: Upload Wallet Data, Enter Manual Lots, Estimate Tax Impact
 * Each modal shows a clear, intentional placeholder with purpose statement.
 */

import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, PenLine, Calculator, ArrowRight } from 'lucide-react';

const MODAL_CONTENT = {
    upload_wallet: {
        icon: Upload,
        color: '#60a5fa',
        title: 'Upload Wallet Data',
        subtitle: 'Coming Soon',
        body: 'Connect your portfolio by uploading a wallet export or CSV from your exchange. This feature will let Untangled read your real holdings — safely and privately.',
        bullets: [
            'Supports CSV exports from Coinbase, Binance, Kraken & more',
            'Your data stays local — never stored on servers',
            'No wallet connection or private keys required',
            'Automatic FIFO calculation from your real history',
        ],
        note: 'This feature is in development. Until it launches, use the manual entry option below.',
        cta: null,
    },
    manual_lots: {
        icon: PenLine,
        color: '#a855f7',
        title: 'Enter Manual Lots',
        subtitle: 'Coming Soon',
        body: "Don't have a CSV? No problem. Enter your crypto purchases manually — one lot at a time — and Untangled will calculate your holding periods and estimated gains.",
        bullets: [
            'Enter any coin, buy date, price and amount',
            'Multiple lots per asset supported',
            'Automatic long-term vs short-term classification',
            'Works alongside uploaded data',
        ],
        note: 'Manual lot entry will be available in the next platform update.',
        cta: null,
    },
    tax_impact: {
        icon: Calculator,
        color: '#4ade80',
        title: 'Estimate Tax Impact',
        subtitle: 'Coming Soon',
        body: "See a calm, plain-English estimate of what selling any position might mean for your taxes — before you make the decision. Not advice. Just awareness.",
        bullets: [
            'Short-term vs long-term gain classification',
            'Estimated tax bracket impact',
            'Side-by-side comparison: sell now vs wait',
            'Plain English — no jargon, no overwhelm',
        ],
        note: 'This is an awareness tool, not tax advice. Always consult a professional for your specific situation.',
        cta: null,
    },
    why_matters_market: {
        icon: null,
        emoji: '🧭',
        color: '#a855f7',
        title: 'Why Market Orientation Matters',
        subtitle: 'Your foundation for every decision',
        body: 'Most investors react to price. Market Orientation teaches you to respond to structure. By understanding which wave you\'re in, you stop making emotional trades and start making structured ones.',
        bullets: [
            'Panic is caused by surprise — orientation removes surprise',
            'Knowing "Wave 2" means you expect dips before the next rise',
            'Most losses come from selling at the wrong moment in the cycle',
            'Orientation gives you confidence when everyone else is confused',
        ],
        note: 'This framework is not a trading signal — it is a mindset anchor that protects your long-term decisions.',
        cta: null,
    },
    why_matters_learn: {
        icon: null,
        emoji: '📚',
        color: '#22c55e',
        title: 'Why the Learn Path Matters',
        subtitle: 'Build the foundation first',
        body: 'Jumping into crypto without learning first is like building a house on sand. The Learn path gives you the mental foundation to make smart decisions — and protect yourself from the mistakes most people make.',
        bullets: [
            'Each lesson removes one source of confusion',
            'Knowledge reduces panic when markets move',
            'You learn to evaluate any asset — not just follow trends',
            'Completed lessons become your personal edge',
        ],
        note: 'You don\'t need to finish everything at once. One lesson at a time is how consistent investors are built.',
        cta: null,
    },
    upgrade_pro: {
        icon: null,
        emoji: '👑',
        color: '#f59e0b',
        title: 'Explore Untangled Pro',
        subtitle: 'Full access to every tool',
        body: 'Untangled Pro gives you unrestricted access to every feature — Live Market Orientation updates, FIFO Portfolio Review, Scenario Planning, the Intelligence Center, and more.',
        bullets: [
            'Market Orientation — live wave tracking',
            'FIFO Review — full portfolio tax awareness',
            'Intelligence Center — daily briefings & narratives',
            'Scenario Playbooks — plan for any market event',
            'Smart Alerts — never miss a structural change',
            'Profit Planning — structured exit strategies',
        ],
        note: 'Pro is designed for long-term investors who want clarity, structure, and calm — not trading signals.',
        cta: { label: 'View Plans', href: '/ChoosePlan' },
    },
};

export default function PlaceholderModal({ type, onClose }) {
    const content = MODAL_CONTENT[type];
    if (!content) return null;

    const Icon = content.icon;
    const color = content.color;

    return (
        <AnimatePresence>
            <>
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onClick={onClose}
                    style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }}
                />
                {/* Modal */}
                <motion.div
                    initial={{ opacity: 0, y: 24, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 16, scale: 0.97 }}
                    transition={{ type: 'spring', damping: 26, stiffness: 280 }}
                    style={{
                        position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
                        zIndex: 201, width: '90%', maxWidth: 520,
                        background: 'rgba(10,11,29,0.98)',
                        border: `1px solid ${color}30`,
                        borderRadius: '1.5rem',
                        boxShadow: `0 0 60px ${color}18, 0 24px 80px rgba(0,0,0,0.6)`,
                        fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
                        maxHeight: '90vh', overflowY: 'auto',
                    }}
                >
                    {/* Header */}
                    <div style={{
                        padding: '1.5rem 1.5rem 1rem',
                        borderBottom: '1px solid rgba(255,255,255,0.06)',
                        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{
                                width: 44, height: 44, borderRadius: '0.875rem',
                                background: `${color}18`, border: `1px solid ${color}35`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                fontSize: content.emoji ? '1.4rem' : undefined,
                            }}>
                                {content.emoji ? content.emoji : Icon ? <Icon size={20} color={color} strokeWidth={1.5} /> : null}
                            </div>
                            <div>
                                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'white', lineHeight: 1.2 }}>{content.title}</div>
                                <div style={{ fontSize: '0.72rem', color, fontWeight: 600, marginTop: '0.18rem' }}>{content.subtitle}</div>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            style={{ width: 32, height: 32, borderRadius: '0.5rem', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.4)', flexShrink: 0 }}
                        >
                            <X size={16} />
                        </button>
                    </div>

                    {/* Body */}
                    <div style={{ padding: '1.25rem 1.5rem' }}>
                        <p style={{ margin: '0 0 1.1rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>
                            {content.body}
                        </p>

                        {/* Bullets */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1.1rem' }}>
                            {content.bullets.map((b, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>
                                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: color, flexShrink: 0, marginTop: 6 }} />
                                    {b}
                                </div>
                            ))}
                        </div>

                        {/* Note */}
                        <div style={{
                            background: `${color}0a`, border: `1px solid ${color}20`,
                            borderRadius: '0.75rem', padding: '0.75rem 0.875rem',
                            fontSize: '0.76rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6,
                            marginBottom: content.cta ? '1rem' : 0,
                        }}>
                            🧘 {content.note}
                        </div>

                        {/* CTA */}
                        {content.cta && (
                            <a href={content.cta.href} style={{ textDecoration: 'none' }}>
                                <motion.button
                                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                    style={{
                                        width: '100%', padding: '0.75rem', borderRadius: '0.75rem',
                                        background: `linear-gradient(135deg, ${color}, ${color}aa)`,
                                        border: 'none', cursor: 'pointer', fontWeight: 700,
                                        fontSize: '0.88rem', color: '#0a0a0f',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
                                        boxShadow: `0 0 20px ${color}30`,
                                    }}
                                >
                                    {content.cta.label} <ArrowRight size={15} />
                                </motion.button>
                            </a>
                        )}
                    </div>
                </motion.div>
            </>
        </AnimatePresence>
    );
}