import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import {
    Home, BookOpen, Zap, BarChart2, Activity, Wrench, Settings,
    Bell, ChevronRight, Lock, CheckCircle, Circle, Flame, Trophy,
    Star, Compass, Shield, Crown, Play, BookMarked
} from 'lucide-react';
import TrustedSources from '@/components/learn/TrustedSources';
import { LESSONS as LESSONS_BASE } from '@/components/learn/LearnTab';
import ImmersiveLessonModal from '@/components/learn/ImmersiveLessonModal';
import GuestWelcomeGuide from '@/components/GuestWelcomeGuide';

const ff = '"Inter", ui-sans-serif, system-ui, sans-serif';

/* ─────────────────────────────────────────────────────────────── */
/*  MOUNTAIN SVG — cinematic purple mountains with visible layers  */
/* ─────────────────────────────────────────────────────────────── */
function Mountain({ height = 200, id: uid = 'mtn' }) {
    return (
        <svg viewBox="0 0 1000 320" width="100%" height={height}
            preserveAspectRatio="xMidYMax slice"
            style={{ display: 'block' }}>
            <defs>
                <linearGradient id={`${uid}_sky`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0e0030"/>
                    <stop offset="50%" stopColor="#1a0045"/>
                    <stop offset="100%" stopColor="#0a001e"/>
                </linearGradient>
                {/* back mountains — far, purple/indigo */}
                <linearGradient id={`${uid}_b1`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4c1d95"/>
                    <stop offset="100%" stopColor="#1e0040"/>
                </linearGradient>
                {/* mid mountains — violet */}
                <linearGradient id={`${uid}_b2`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5b21b6"/>
                    <stop offset="100%" stopColor="#270050"/>
                </linearGradient>
                {/* front mountains — bright violet */}
                <linearGradient id={`${uid}_b3`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6d28d9"/>
                    <stop offset="100%" stopColor="#3b0764"/>
                </linearGradient>
                {/* closest layer — dark purple silhouette */}
                <linearGradient id={`${uid}_b4`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed"/>
                    <stop offset="100%" stopColor="#4c1d95"/>
                </linearGradient>
                {/* valley floor */}
                <linearGradient id={`${uid}_floor`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b0764"/>
                    <stop offset="100%" stopColor="#1a0030"/>
                </linearGradient>
                {/* moon halo */}
                <radialGradient id={`${uid}_moon`} cx="75%" cy="18%" r="22%">
                    <stop offset="0%" stopColor="#ede9fe" stopOpacity="0.9"/>
                    <stop offset="25%" stopColor="#c4b5fd" stopOpacity="0.45"/>
                    <stop offset="65%" stopColor="#6d28d9" stopOpacity="0.15"/>
                    <stop offset="100%" stopColor="#0e0030" stopOpacity="0"/>
                </radialGradient>
                {/* peak glow */}
                <radialGradient id={`${uid}_pk`} cx="50%" cy="30%" r="60%">
                    <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.55"/>
                    <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0"/>
                </radialGradient>
                {/* valley mist */}
                <radialGradient id={`${uid}_mist`} cx="50%" cy="80%" r="55%">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.35"/>
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0"/>
                </radialGradient>
                <filter id={`${uid}_glow`}><feGaussianBlur stdDeviation="6"/></filter>
                <filter id={`${uid}_glow2`}><feGaussianBlur stdDeviation="3"/></filter>
                <filter id={`${uid}_glow12`}><feGaussianBlur stdDeviation="12"/></filter>
            </defs>

            {/* SKY */}
            <rect width="1000" height="320" fill={`url(#${uid}_sky)`}/>

            {/* Stars */}
            {[[48,15],[115,9],[195,22],[285,6],[368,17],[455,10],[538,25],[618,8],[705,18],[788,12],[858,28],[93,36],[238,30],[415,38],[578,24],[728,42],[168,48],[345,44],[820,19],[960,14],[505,48]].map(([x,y],i)=>(
                <circle key={i} cx={x} cy={y} r={i%3===0?1.5:i%5===0?1.1:0.7} fill="#ddd6fe" opacity={0.2+((i*13)%9)*0.07}/>
            ))}

            {/* Moon halo */}
            <ellipse cx="750" cy="55" rx="140" ry="90" fill={`url(#${uid}_moon)`}/>
            {/* Moon body */}
            <circle cx="750" cy="52" r="19" fill="#f5f0ff" opacity="0.9" filter={`url(#${uid}_glow2)`}/>
            <circle cx="750" cy="52" r="16" fill="#ede9fe" opacity="0.95"/>
            {/* Moon shadow (crescent) */}
            <circle cx="758" cy="48" r="12" fill="#1a0045" opacity="0.3"/>

            {/* Valley mist glow */}
            <ellipse cx="500" cy="280" rx="700" ry="100" fill={`url(#${uid}_mist)`} filter={`url(#${uid}_glow12)`}/>

            {/* ── BACK MOUNTAIN RANGE (farthest, lightest) ── */}
            <path d="
                M0 200 L55 130 L110 160 L180 85 L255 135 L330 72 L410 118 L485 80 L560 108 
                L635 68 L710 100 L785 60 L860 92 L930 55 L1000 78 
                L1000 320 L0 320Z" 
                fill={`url(#${uid}_b1)`}/>

            {/* Peak glow on tallest back peak */}
            <ellipse cx="785" cy="60" rx="35" ry="18" fill={`url(#${uid}_pk)`} filter={`url(#${uid}_glow)`}/>
            <ellipse cx="485" cy="80" rx="28" ry="14" fill={`url(#${uid}_pk)`} filter={`url(#${uid}_glow)`}/>

            {/* ── MID MOUNTAIN RANGE ── */}
            <path d="
                M0 220 L70 155 L130 178 L205 105 L280 155 L355 92 L435 138 L510 100 L585 130 
                L660 95 L735 125 L810 88 L885 118 L950 90 L1000 105 
                L1000 320 L0 320Z" 
                fill={`url(#${uid}_b2)`}/>

            {/* ── FRONT MOUNTAIN RANGE (brightest peaks) ── */}
            <path d="
                M0 248 L60 188 L115 210 L185 155 L250 192 L320 140 L400 178 L470 148 L545 175 
                L615 148 L685 172 L755 145 L825 168 L895 148 L955 162 L1000 155 
                L1000 320 L0 320Z" 
                fill={`url(#${uid}_b3)`}/>

            {/* Fog band between front and closest */}
            <ellipse cx="500" cy="255" rx="700" ry="28" fill="#5b21b6" opacity="0.18" filter={`url(#${uid}_glow)`}/>

            {/* ── CLOSEST DARK SILHOUETTE ── */}
            <path d="
                M0 278 L45 252 L95 265 L150 242 L210 260 L275 238 L345 258 L415 242 L490 262 
                L560 244 L630 264 L700 248 L770 266 L840 250 L910 268 L960 255 L1000 260 
                L1000 320 L0 320Z" 
                fill={`url(#${uid}_b4)`}/>

            {/* ── VALLEY FLOOR ── */}
            <path d="M0 295 L1000 295 L1000 320 L0 320Z" fill={`url(#${uid}_floor)`}/>

            {/* Atmospheric purple light at base */}
            <ellipse cx="500" cy="300" rx="600" ry="35" fill="#7c3aed" opacity="0.12" filter={`url(#${uid}_glow12)`}/>
        </svg>
    );
}

/* ─────────────────────────────────────────────────────────────── */
/*  PROGRESS RING                                                   */
/* ─────────────────────────────────────────────────────────────── */
function ProgressRing({ pct = 67, size = 148, stroke = 11 }) {
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const dash = circ * (pct / 100);
    return (
        <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
            <div style={{ position: 'absolute', inset: -10, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.22) 0%, transparent 70%)', pointerEvents: 'none' }}/>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)', position: 'absolute', inset: 0 }}>
                <defs>
                    <linearGradient id="rg_learn" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#4c1d95"/>
                        <stop offset="50%" stopColor="#8b5cf6"/>
                        <stop offset="100%" stopColor="#c4b5fd"/>
                    </linearGradient>
                </defs>
                <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(139,92,246,0.1)" strokeWidth={stroke}/>
                <motion.circle cx={size/2} cy={size/2} r={r} fill="none"
                    stroke="url(#rg_learn)" strokeWidth={stroke} strokeLinecap="round"
                    initial={{ strokeDasharray: `0 ${circ}` }}
                    animate={{ strokeDasharray: `${dash} ${circ}` }}
                    transition={{ duration: 1.6, ease: 'easeOut', delay: 0.4 }}
                    style={{ filter: 'drop-shadow(0 0 12px rgba(139,92,246,0.85))' }}/>
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.08rem' }}>
                <span style={{ fontSize: size * 0.21, fontWeight: 900, color: '#c4b5fd', lineHeight: 1, textShadow: '0 0 22px rgba(196,181,253,0.7)', fontFamily: ff }}>{pct}%</span>
                <span style={{ fontSize: size * 0.09, color: 'rgba(255,255,255,0.42)', letterSpacing: '0.06em', fontFamily: ff }}>Complete</span>
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────── */
/*  SIDEBAR                                                         */
/* ─────────────────────────────────────────────────────────────── */
const NAV_ITEMS = [
    { icon: Home,      label: 'Home',    href: '/'                   },
    { icon: BookOpen,  label: 'Learn',   href: '/Learn', active: true },
    { icon: Zap,       label: 'Act',     href: '/ProDashboard#execute' },
    { icon: BarChart2, label: 'Review',  href: '/ProDashboard#review'  },
    { icon: Activity,  label: 'Tracker', href: '/Tracker'              },
];

function Sidebar({ isSignedIn, progressPercent, completedLessons, navigate }) {
    return (
        <div style={{ width: 248, flexShrink: 0, background: '#07040f', borderRight: '1px solid rgba(139,92,246,0.12)', display: 'flex', flexDirection: 'column', height: '100vh', position: 'sticky', top: 0, overflowY: 'auto', fontFamily: ff }}>
            {/* Logo */}
            <div style={{ padding: '1.4rem 1.1rem 0.9rem', borderBottom: '1px solid rgba(139,92,246,0.1)', flexShrink: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{ width: 34, height: 34, borderRadius: '0.6rem', background: 'linear-gradient(135deg,#7c3aed,#4c1d95)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 18px rgba(124,58,237,0.55)', fontSize: '0.85rem' }}>✦</div>
                    <span style={{ fontSize: '0.88rem', fontWeight: 800, color: 'white', letterSpacing: '0.09em' }}>UNTANGLED</span>
                </div>
            </div>
            {/* Nav */}
            <nav style={{ padding: '0.65rem 0.6rem', flexShrink: 0 }}>
                {NAV_ITEMS.map(item => {
                    const Icon = item.icon;
                    const navHref = (!isSignedIn && (item.href.startsWith('/ProDashboard') || item.href === '/Tracker')) ? '/login' : item.href;
                    return (
                        <Link key={item.label} to={navHref} style={{ textDecoration: 'none' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.58rem 0.8rem', borderRadius: '0.65rem', marginBottom: '0.15rem', background: item.active ? 'rgba(139,92,246,0.16)' : 'transparent', border: item.active ? '1px solid rgba(139,92,246,0.38)' : '1px solid transparent', boxShadow: item.active ? '0 0 18px rgba(139,92,246,0.22), inset 0 0 10px rgba(139,92,246,0.07)' : 'none', cursor: 'pointer', transition: 'all 0.18s' }}>
                                <Icon size={14} color={item.active ? '#a78bfa' : 'rgba(255,255,255,0.35)'}/>
                                <span style={{ fontSize: '0.8rem', fontWeight: item.active ? 600 : 400, color: item.active ? 'white' : 'rgba(255,255,255,0.4)' }}>{item.label}</span>
                                {item.active && <div style={{ marginLeft: 'auto', width: 5, height: 5, borderRadius: '50%', background: '#a78bfa', boxShadow: '0 0 7px #a78bfa' }}/>}
                            </div>
                        </Link>
                    );
                })}
                <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: '0.6rem 0' }}/>
                {[{ icon: Wrench, label: 'Resources', href: createPageUrl('Resources') }, { icon: Settings, label: 'Settings', href: createPageUrl('AdvancedSettings') }].map(item => {
                    const Icon = item.icon;
                    const secHref = !isSignedIn ? '/login' : item.href;
                    return (
                        <Link key={item.label} to={secHref} style={{ textDecoration: 'none' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.58rem 0.8rem', borderRadius: '0.65rem', marginBottom: '0.15rem', cursor: 'pointer' }}>
                                <Icon size={14} color="rgba(255,255,255,0.26)"/>
                                <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.33)' }}>{item.label}</span>
                            </div>
                        </Link>
                    );
                })}
            </nav>

            {/* Progress card */}
            <div style={{ margin: '0 0.65rem 0.55rem', borderRadius: '0.875rem', background: 'linear-gradient(135deg,rgba(139,92,246,0.13),rgba(109,40,217,0.07))', border: '1px solid rgba(139,92,246,0.22)', padding: '0.9rem', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
                <div style={{ position: 'absolute', top: -18, right: -18, width: 72, height: 72, background: 'radial-gradient(circle,rgba(139,92,246,0.28),transparent)', pointerEvents: 'none' }}/>
                <div style={{ fontSize: '0.55rem', fontWeight: 700, letterSpacing: '0.13em', color: 'rgba(255,255,255,0.3)', marginBottom: '0.35rem' }}>YOUR PROGRESS</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#a78bfa', lineHeight: 1, textShadow: '0 0 16px rgba(167,139,250,0.48)' }}>
                    {isSignedIn ? `${progressPercent}%` : '—'}
                </div>
                <div style={{ fontSize: '0.63rem', color: 'rgba(255,255,255,0.38)', marginBottom: '0.55rem' }}>Complete</div>
                <div style={{ height: 3.5, borderRadius: 999, background: 'rgba(255,255,255,0.07)', overflow: 'hidden', marginBottom: '0.35rem' }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: isSignedIn ? `${progressPercent}%` : '0%' }} transition={{ duration: 1.2, ease: 'easeOut', delay: 0.5 }}
                        style={{ height: '100%', background: 'linear-gradient(90deg,#6d28d9,#c084fc)', borderRadius: 999, boxShadow: '0 0 7px rgba(167,139,250,0.55)' }}/>
                </div>
                <div style={{ fontSize: '0.58rem', color: 'rgba(255,255,255,0.28)' }}>
                    {isSignedIn ? `${completedLessons} of ${TOTAL_LESSONS} Lessons` : 'Sign in to track'}
                </div>
            </div>

            {/* Streak card */}
            <div style={{ margin: '0 0.65rem 0.55rem', borderRadius: '0.875rem', background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.2)', padding: '0.85rem', flexShrink: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.38rem', marginBottom: '0.28rem' }}>
                    <Flame size={12} color="#f59e0b"/>
                    <span style={{ fontSize: '0.55rem', fontWeight: 700, letterSpacing: '0.11em', color: 'rgba(255,255,255,0.35)' }}>CURRENT STREAK</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.3rem' }}>
                    <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#f59e0b', lineHeight: 1, textShadow: '0 0 14px rgba(245,158,11,0.48)' }}>12</span>
                    <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.33)' }}>Days</span>
                </div>
                <div style={{ fontSize: '0.6rem', color: '#f59e0b', marginTop: '0.22rem', fontWeight: 600 }}>Keep it up!</div>
            </div>

            {/* Upgrade card */}
            <div style={{ margin: '0 0.65rem 0.55rem', borderRadius: '0.875rem', background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)', padding: '0.85rem', flexShrink: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.38rem', marginBottom: '0.45rem' }}>
                    <Trophy size={12} color="#f59e0b"/>
                    <span style={{ fontSize: '0.63rem', fontWeight: 700, color: 'rgba(255,255,255,0.45)' }}>Upgrade to</span>
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'white', marginBottom: '0.45rem' }}>UNTANGLED PRO</div>
                {['Advanced Tools', 'Exclusive Content', 'Priority Support'].map(f => (
                    <div key={f} style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.38)', marginBottom: '0.18rem', display: 'flex', alignItems: 'center', gap: '0.32rem' }}>
                        <span style={{ color: '#a78bfa', fontSize: '0.48rem' }}>✦</span>{f}
                    </div>
                ))}
                <motion.button whileHover={{ scale: 1.02, boxShadow: '0 0 18px rgba(139,92,246,0.38)' }} whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('/ChoosePlan')}
                    style={{ width: '100%', marginTop: '0.65rem', padding: '0.5rem', borderRadius: '0.55rem', background: 'linear-gradient(135deg,#7c3aed,#5b21b6)', border: '1px solid rgba(167,139,250,0.3)', cursor: 'pointer', fontSize: '0.72rem', fontWeight: 700, color: 'white' }}>
                    See Pro Plan →
                </motion.button>
            </div>

            {/* Mountain quote card */}
            <div style={{ margin: '0 0.65rem 0.75rem', borderRadius: '0.875rem', overflow: 'hidden', border: '1px solid rgba(139,92,246,0.2)', position: 'relative', flexShrink: 0 }}>
                <Mountain height={90} id="sb_mtn"/>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(8,4,22,0.96) 0%,rgba(8,4,22,0.5) 50%,rgba(8,4,22,0.1) 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0.7rem' }}>
                    <span style={{ color: '#a78bfa', fontSize: '0.65rem', marginBottom: '0.22rem' }}>✦</span>
                    <p style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.65, margin: 0, fontStyle: 'italic' }}>Stay patient.<br/>Stay disciplined.<br/>Stay free.</p>
                </div>
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────── */
/*  DATA                                                            */
/* ─────────────────────────────────────────────────────────────── */
const STAGES = [
    { id: 'all',        label: 'All',        sub: 'Full Course',  Icon: BookOpen, nums: [1,2,3,4,5,6,7,8,9,10,11,12] },
    { id: 'foundation', label: 'Foundation', sub: 'Start Here',   Icon: Star,     nums: [1,2,3,4]    },
    { id: 'system',     label: 'System',     sub: 'Clarity Loop', Icon: Compass,  nums: [5,6]        },
    { id: 'execution',  label: 'Execution',  sub: 'Plan & Act',   Icon: Zap,      nums: [7,8,9]      },
    { id: 'protection', label: 'Protection', sub: 'Stay Safe',    Icon: Shield,   nums: [10]         },
    { id: 'legacy',     label: 'Legacy',     sub: 'Long-Term',    Icon: Crown,    nums: [11,12]      },
];

const LESSON_GLOWS = [
    { glow: '#22c55e', bg: 'rgba(34,197,94,0.1)',    border: 'rgba(34,197,94,0.22)',   accent: '#22c55e', emoji: '🧭' },
    { glow: '#60a5fa', bg: 'rgba(96,165,250,0.1)',   border: 'rgba(96,165,250,0.22)',  accent: '#60a5fa', emoji: '📖' },
    { glow: '#f59e0b', bg: 'rgba(245,158,11,0.1)',   border: 'rgba(245,158,11,0.22)',  accent: '#f59e0b', emoji: '⚡' },
    { glow: '#f87171', bg: 'rgba(248,113,113,0.08)', border: 'rgba(248,113,113,0.22)', accent: '#f87171', emoji: '🛡️' },
    { glow: '#34d399', bg: 'rgba(52,211,153,0.08)',  border: 'rgba(52,211,153,0.22)',  accent: '#34d399', emoji: '🗺️' },
    { glow: '#c084fc', bg: 'rgba(192,132,252,0.1)',  border: 'rgba(192,132,252,0.22)', accent: '#c084fc', emoji: '🔗' },
    { glow: '#22c55e', bg: 'rgba(34,197,94,0.1)',    border: 'rgba(34,197,94,0.22)',   accent: '#22c55e', emoji: '📋' },
    { glow: '#8b5cf6', bg: 'rgba(139,92,246,0.13)',  border: 'rgba(139,92,246,0.35)',  accent: '#a78bfa', emoji: '🧠' },
    { glow: '#f59e0b', bg: 'rgba(245,158,11,0.1)',   border: 'rgba(245,158,11,0.22)',  accent: '#f59e0b', emoji: '💰' },
    { glow: '#ef4444', bg: 'rgba(239,68,68,0.08)',   border: 'rgba(239,68,68,0.22)',   accent: '#f87171', emoji: '🛡️' },
    { glow: '#3b82f6', bg: 'rgba(59,130,246,0.08)',  border: 'rgba(59,130,246,0.18)',  accent: '#60a5fa', emoji: '🌅' },
    { glow: '#c084fc', bg: 'rgba(192,132,252,0.1)',  border: 'rgba(192,132,252,0.22)', accent: '#c084fc', emoji: '💎' },
];

const LESSONS = LESSONS_BASE.map((l, i) => ({
  ...l,
  ...LESSON_GLOWS[i],
  status: l.status,
}));

const TAG_COLOR = {
    Plan: '#22c55e', Structure: '#22c55e',
    Discipline: '#a78bfa', Execution: '#a78bfa', Mindset: '#a78bfa',
    Profits: '#f59e0b', Capital: '#f59e0b',
    Safety: '#f87171', Research: '#94a3b8',
    Wealth: '#60a5fa', Patience: '#60a5fa',
    Legacy: '#c084fc', Family: '#c084fc',
    Cycles: '#34d399', Awareness: '#34d399',
    Basics: '#60a5fa', Foundation: '#60a5fa',
    Strategy: '#f59e0b', Action: '#f59e0b',
    Risk: '#f87171', Protection: '#f87171',
    Landscape: '#a78bfa',
    System: '#c084fc',
};

const SMART = [
    { emoji: '🧠', label: 'Understand First',    sub: 'Learn the market before you act in the market.', color: '#22c55e', borderCol: 'rgba(34,197,94,0.22)'  },
    { emoji: '🧭', label: 'Move With Structure', sub: 'Use lessons to guide decisions, not emotion.',   color: '#3b82f6', borderCol: 'rgba(59,130,246,0.22)'  },
    { emoji: '🏆', label: 'Build Long-Term',     sub: 'Small disciplined steps become real confidence.',color: '#f59e0b', borderCol: 'rgba(245,158,11,0.22)'  },
];

/* ─────────────────────────────────────────────────────────────── */
/*  SMALL COMPONENTS                                                */
/* ─────────────────────────────────────────────────────────────── */
function Tag({ label }) {
    const color = TAG_COLOR[label] || '#94a3b8';
    return (
        <span style={{ fontSize: '0.57rem', fontWeight: 600, padding: '0.18rem 0.55rem', borderRadius: 999, background: `${color}16`, border: `1px solid ${color}38`, color, whiteSpace: 'nowrap' }}>
            {label}
        </span>
    );
}

function StatusBadge({ lesson }) {
    if (lesson.status === 'complete')  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.65rem', fontWeight: 600, color: '#22c55e', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.28)', padding: '0.22rem 0.65rem', borderRadius: 999, whiteSpace: 'nowrap' }}><CheckCircle size={11}/> Completed</span>;
    if (lesson.status === 'progress')  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.65rem', fontWeight: 600, color: '#a78bfa', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)', padding: '0.22rem 0.65rem', borderRadius: 999, whiteSpace: 'nowrap' }}><Play size={10}/> {lesson.pct}%</span>;
    if (lesson.status === 'available') return <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.65rem', fontWeight: 600, color: '#60a5fa', background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.25)', padding: '0.22rem 0.65rem', borderRadius: 999, whiteSpace: 'nowrap' }}><Circle size={10}/> Available</span>;
    return <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.65rem', fontWeight: 600, color: 'rgba(255,255,255,0.28)', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.22rem 0.65rem', borderRadius: 999, whiteSpace: 'nowrap' }}><Lock size={10}/> Locked</span>;
}

/* ─────────────────────────────────────────────────────────────── */
/*  LESSON MODAL                                                    */
/* ─────────────────────────────────────────────────────────────── */
/* ─────────────────────────────────────────────────────────────── */
/*  LESSON CARD                                                     */
/* ─────────────────────────────────────────────────────────────── */
function LessonCard({ lesson, index, onOpen }) {
    const [hov, setHov] = useState(false);
    const locked = lesson.status === 'locked';
    const inProg = lesson.status === 'progress';
    const done   = lesson.status === 'complete';

    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.065, duration: 0.32 }}
            onHoverStart={() => !locked && setHov(true)}
            onHoverEnd={() => setHov(false)}
            onClick={() => !locked && onOpen(lesson)}
            style={{
                borderRadius: '1rem',
                background: inProg ? 'linear-gradient(135deg,#12082a,#0c0118)' : done ? 'linear-gradient(135deg,#071a0f,#0c0115)' : '#0f0d1e',
                border: `1px solid ${inProg ? 'rgba(139,92,246,0.42)' : done ? 'rgba(34,197,94,0.22)' : 'rgba(255,255,255,0.07)'}`,
                overflow: 'hidden', position: 'relative',
                opacity: locked ? 0.5 : 1,
                cursor: locked ? 'not-allowed' : 'pointer',
                boxShadow: hov ? `0 8px 32px ${lesson.glow}30` : '0 2px 10px rgba(0,0,0,0.45)',
                transform: hov ? 'translateY(-2px)' : 'translateY(0)',
                transition: 'all 0.18s ease',
            }}>
            {/* ambient glow top-right */}
            {(inProg || done) && (
                <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, background: `radial-gradient(circle, ${lesson.glow}22, transparent 70%)`, pointerEvents: 'none' }}/>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '0.95rem 1.1rem', position: 'relative', zIndex: 1 }}>
                {/* Lesson image box */}
                <div style={{ width: 70, height: 70, borderRadius: '0.875rem', flexShrink: 0, background: locked ? 'rgba(255,255,255,0.04)' : lesson.bg, border: `1px solid ${locked ? 'rgba(255,255,255,0.08)' : lesson.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.9rem', boxShadow: locked ? 'none' : `0 0 22px ${lesson.glow}2a`, position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 40% 40%, ${lesson.glow}25, transparent 70%)` }}/>
                    <span style={{ position: 'relative', zIndex: 1 }}>{locked ? '🔒' : lesson.emoji}</span>
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.6rem', marginBottom: '0.25rem' }}>
                        <div style={{ minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.38rem' }}>
                                <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.2)', fontWeight: 700, flexShrink: 0 }}>#{lesson.num}</span>
                                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: locked ? 'rgba(255,255,255,0.32)' : 'white', lineHeight: 1.25 }}>{lesson.title}</span>
                            </div>
                        </div>
                        <StatusBadge lesson={lesson}/>
                    </div>
                    <p style={{ fontSize: '0.71rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.5, margin: '0 0 0.45rem' }}>{lesson.sub}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.28rem' }}>
                        {lesson.tags.map(t => <Tag key={t} label={t}/>)}
                    </div>
                </div>

                {!locked && <ChevronRight size={14} color="rgba(255,255,255,0.18)" style={{ flexShrink: 0 }}/>}
            </div>

            {/* Progress bar for in-progress */}
            {inProg && (
                <div style={{ height: 3, background: 'rgba(255,255,255,0.05)' }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${lesson.pct}%` }}
                        transition={{ duration: 1.3, ease: 'easeOut', delay: 0.5 }}
                        style={{ height: '100%', background: 'linear-gradient(90deg,#5b21b6,#a78bfa)', boxShadow: '0 0 8px rgba(139,92,246,0.65)' }}/>
                </div>
            )}
        </motion.div>
    );
}

/* ─────────────────────────────────────────────────────────────── */
/*  MAIN PAGE                                                       */
/* ─────────────────────────────────────────────────────────────── */
// ── Shared progress calculation ──────────────────────────────────
const TOTAL_LESSONS = 12;

function calcProgress(userProgress) {
    const completedPillars = [
        userProgress?.pillar_1_completed,
        userProgress?.pillar_2_completed,
        userProgress?.pillar_3_completed,
        userProgress?.pillar_4_completed,
        userProgress?.pillar_5_completed,
    ].filter(Boolean).length;
    const completedLessons = completedPillars * 2;
    const progressPercent = TOTAL_LESSONS > 0 ? Math.round((completedLessons / TOTAL_LESSONS) * 100) : 0;
    return { completedPillars, completedLessons, progressPercent };
}

export default function Learn() {
    const navigate = useNavigate();
    const [activeStage, setActiveStage] = useState('all');
    const [openLesson, setOpenLesson] = useState(null);
    const [mainTab, setMainTab] = useState('lessons');

    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try { return await base44.auth.me(); } catch { return null; }
        },
        retry: false,
    });

    const { data: userProgress } = useQuery({
        queryKey: ['userProgress', user?.email],
        queryFn: () => base44.entities.UserProgress.filter({ user_email: user.email }),
        enabled: !!user?.email,
        select: data => data[0] || null,
    });

    const isSignedIn = !!user;
    const isPro = user?.subscription_tier === 'pro';
    const { completedLessons, progressPercent } = calcProgress(userProgress);

    // Lesson unlock logic
    const getLessonStatus = (lessonNum) => {
        if (!isSignedIn) {
            return lessonNum <= 3 ? 'available' : 'locked';
        }
        if (isPro) return 'available';
        return lessonNum <= 6 ? 'available' : 'locked';
    };

    const activeStageData = STAGES.find(s => s.id === activeStage);
    const lessonsWithAccess = LESSONS.map((lesson) => {
        const accessStatus = getLessonStatus(lesson.num);

        if (accessStatus === 'locked') {
            return { ...lesson, status: 'locked', pct: 0 };
        }

        if (!isSignedIn) {
            return { ...lesson, status: 'available', pct: 0 };
        }

        if (lesson.num <= completedLessons) {
            return { ...lesson, status: 'complete', pct: 100 };
        }

        if (lesson.num === completedLessons + 1) {
            return { ...lesson, status: 'progress', pct: lesson.pct || 25 };
        }

        return { ...lesson, status: 'available', pct: 0 };
    });
    const currentLesson = lessonsWithAccess.find(l => l.status === 'progress')
        || lessonsWithAccess.find(l => l.status === 'available')
        || lessonsWithAccess[0];
    const visibleLessons = lessonsWithAccess.filter(l => activeStageData.nums.includes(l.num));

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#080613', fontFamily: ff, color: 'white' }}>
            <AnimatePresence>
                {openLesson && <ImmersiveLessonModal lesson={openLesson} onClose={() => setOpenLesson(null)} />}
            </AnimatePresence>

            {/* ── SIDEBAR (desktop) ── */}
            <div className="hidden md:flex" style={{ flexShrink: 0 }}>
                <Sidebar isSignedIn={isSignedIn} progressPercent={progressPercent} completedLessons={completedLessons} navigate={navigate} />
            </div>

            {/* ── SCROLL AREA ── */}
            <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}
                    style={{ maxWidth: 900, margin: '0 auto', padding: '1.6rem 1.3rem', paddingBottom: 'calc(140px + env(safe-area-inset-bottom))' }}>

                    {/* ── PAGE HEADER ── */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.6rem' }}>
                        <div>
                            {isSignedIn ? (
                                <>
                                    <h1 style={{ fontSize: 'clamp(1.25rem,3.5vw,1.8rem)', fontWeight: 800, margin: 0, lineHeight: 1.15 }}>
                                        Continue Learning, {user?.full_name?.split(' ')[0] || 'there'} 👋
                                    </h1>
                                    <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.37)', margin: '0.3rem 0 0' }}>
                                        {completedLessons} of {TOTAL_LESSONS} complete · {progressPercent}%
                                    </p>
                                </>
                            ) : (
                                <>
                                    <h1 style={{ fontSize: 'clamp(1.25rem,3.5vw,1.8rem)', fontWeight: 800, margin: 0, lineHeight: 1.15 }}>
                                        Start Learning
                                    </h1>
                                    <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.37)', margin: '0.3rem 0 0' }}>
                                        Explore the first lessons for free. Build your foundation before creating an account.
                                    </p>
                                    <p style={{ fontSize: '0.75rem', color: 'rgba(139,92,246,0.7)', margin: '0.2rem 0 0', fontWeight: 600 }}>
                                        Free Preview — 3 of 12 lessons available
                                    </p>
                                </>
                            )}
                        </div>
                        {isSignedIn && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                                <div style={{ width: 37, height: 37, borderRadius: '50%', background: 'linear-gradient(135deg,#7c3aed,#4c1d95)', border: '2px solid rgba(139,92,246,0.48)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, boxShadow: '0 0 14px rgba(124,58,237,0.42)', fontSize: '0.88rem' }}>
                                    {user?.full_name?.[0] || 'U'}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* ── Guest Welcome (non-authenticated) ── */}
                    {!isSignedIn && (
                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.35 }}
                            style={{ marginBottom: '1.5rem' }}
                        >
                            <GuestWelcomeGuide embedded />
                        </motion.div>
                    )}

                    {/* ── MAIN TAB SWITCHER ── */}
                    <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.5rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(139,92,246,0.14)', borderRadius: '0.875rem', padding: '0.3rem' }}>
                        {[
                            { id: 'lessons', label: 'Lessons', icon: BookOpen },
                            { id: 'sources', label: 'Trusted Sources', icon: BookMarked },
                        ].map(tab => {
                            const Icon = tab.icon;
                            const on = mainTab === tab.id;
                            return (
                                <button key={tab.id} onClick={() => setMainTab(tab.id)}
                                    style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', padding: '0.58rem 1rem', borderRadius: '0.65rem', cursor: 'pointer', fontSize: '0.8rem', fontWeight: on ? 700 : 400, color: on ? 'white' : 'rgba(255,255,255,0.38)', background: on ? 'rgba(139,92,246,0.2)' : 'transparent', border: on ? '1px solid rgba(139,92,246,0.38)' : '1px solid transparent', boxShadow: on ? '0 0 18px rgba(139,92,246,0.18)' : 'none', transition: 'all 0.18s' }}>
                                    <Icon size={13} color={on ? '#a78bfa' : 'rgba(255,255,255,0.35)'} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    {/* ── TRUSTED SOURCES TAB ── */}
                    {mainTab === 'sources' && <TrustedSources />}

                    {/* ── LESSONS TAB CONTENT ── */}
                    {mainTab === 'lessons' && <>

                    {/* ── HERO CARD ── */}
                    <motion.div
                        whileHover={{ boxShadow: '0 0 80px rgba(139,92,246,0.28)' }}
                        transition={{ duration: 0.3 }}
                        style={{ borderRadius: '1.35rem', overflow: 'hidden', position: 'relative', marginBottom: '1.35rem', border: '1px solid rgba(139,92,246,0.28)', minHeight: 230, boxShadow: '0 0 55px rgba(139,92,246,0.14)', background: '#07040f' }}>

                        {/* mountain bg */}
                        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
                            <Mountain height={340} id="hero_mtn"/>
                            {/* overlays — left side darkened for text legibility, right stays open for mountain */}
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(105deg, rgba(8,4,22,0.95) 0%, rgba(8,4,22,0.78) 38%, rgba(8,4,22,0.12) 100%)' }}/>
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(8,4,22,0.5) 0%, transparent 30%, rgba(8,4,22,0.35) 100%)' }}/>
                        </div>

                        {/* ambient purple orb top-right */}
                        <div style={{ position: 'absolute', top: -50, right: -50, width: 300, height: 300, background: 'radial-gradient(circle,rgba(139,92,246,0.22),transparent 70%)', pointerEvents: 'none' }}/>

                        <div style={{ position: 'relative', zIndex: 1, padding: '2rem 2.1rem', display: 'flex', gap: '2.2rem', alignItems: 'center', flexWrap: 'wrap' }}>
                            {/* LEFT */}
                            <div style={{ flex: '1 1 260px', minWidth: 0 }}>
                                <div style={{ display: 'inline-block', fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.17em', color: '#8b5cf6', background: 'rgba(139,92,246,0.14)', border: '1px solid rgba(139,92,246,0.3)', padding: '0.19rem 0.62rem', borderRadius: '0.4rem', marginBottom: '0.8rem' }}>
                                    CURRENT LESSON
                                </div>
                                <h2 style={{ fontSize: 'clamp(1.45rem,3.2vw,2.05rem)', fontWeight: 900, color: 'white', margin: '0 0 0.5rem', lineHeight: 1.08, textShadow: '0 0 35px rgba(139,92,246,0.4)' }}>
                                    {currentLesson.title}
                                </h2>
                                <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.65, margin: '0 0 0.95rem', maxWidth: 340 }}>
                                    {currentLesson.sub}
                                </p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem', marginBottom: '1.3rem' }}>
                                    {currentLesson.tags.map(t => <Tag key={t} label={t}/>)}
                                </div>
                                <motion.button
                                    onClick={() => currentLesson.status === 'locked' ? navigate('/ChoosePlan') : setOpenLesson(currentLesson)}
                                    whileHover={{ scale: 1.04, boxShadow: '0 0 36px rgba(124,58,237,0.65)' }}
                                    whileTap={{ scale: 0.97 }}
                                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.78rem 1.6rem', borderRadius: '0.8rem', background: 'linear-gradient(135deg,#7c3aed,#5b21b6)', border: '1px solid rgba(167,139,250,0.38)', cursor: 'pointer', fontSize: '0.86rem', fontWeight: 700, color: 'white', boxShadow: '0 0 26px rgba(124,58,237,0.48)' }}>
                                    {isSignedIn ? 'Continue Lesson' : 'Start Free Lesson'} <ChevronRight size={15}/>
                                </motion.button>
                            </div>

                            {/* RIGHT ring */}
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, gap: '0.6rem' }}>
                               <ProgressRing pct={isSignedIn ? progressPercent : 0} size={150} stroke={11}/>
                               <div style={{ textAlign: 'center' }}>
                                   <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.42)' }}>
                                       {isSignedIn ? `Lesson ${completedLessons} of ${TOTAL_LESSONS}` : 'Free Preview — 3 of 12'}
                                   </div>
                                   <div style={{ fontSize: '0.58rem', color: 'rgba(139,92,246,0.7)', marginTop: '0.08rem' }}>
                                       {isSignedIn ? 'Your Progress' : 'Sign in for full access'}
                                   </div>
                               </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* ── STAGE TABS ── */}
                    <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.25rem', marginBottom: '1.45rem' }} className="hide-scrollbar">
                        {STAGES.map(s => {
                            const Icon = s.Icon;
                            const on = s.id === activeStage;
                            return (
                                <motion.button key={s.id}
                                    whileHover={!on ? { scale: 1.03 } : {}}
                                    whileTap={{ scale: 0.97 }}
                                    onClick={() => setActiveStage(s.id)}
                                    style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.22rem', padding: '0.68rem 1.1rem', borderRadius: '0.875rem', cursor: 'pointer', minWidth: 98, background: on ? 'linear-gradient(135deg,rgba(139,92,246,0.2),rgba(109,40,217,0.1))' : 'rgba(255,255,255,0.035)', border: on ? '1px solid rgba(139,92,246,0.48)' : '1px solid rgba(255,255,255,0.08)', boxShadow: on ? '0 0 22px rgba(139,92,246,0.32), inset 0 0 14px rgba(139,92,246,0.07)' : 'none', transition: 'all 0.2s' }}>
                                    <Icon size={13} color={on ? '#a78bfa' : 'rgba(255,255,255,0.35)'}/>
                                    <span style={{ fontSize: '0.72rem', fontWeight: on ? 700 : 400, color: on ? 'white' : 'rgba(255,255,255,0.42)' }}>{s.label}</span>
                                    <span style={{ fontSize: '0.58rem', color: on ? '#a78bfa' : 'rgba(255,255,255,0.24)' }}>{s.sub}</span>
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* ── LESSON LIST ── */}
                    <div style={{ marginBottom: '1.8rem' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.45rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'white', margin: 0 }}>{activeStageData.label} Lessons</h3>
                                <p style={{ fontSize: '0.71rem', color: 'rgba(255,255,255,0.33)', margin: '0.22rem 0 0' }}>Follow the path one step at a time.</p>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.38)' }}>
                                    {isSignedIn ? `${visibleLessons.filter(l=>l.status==='complete').length} of ${visibleLessons.length} Completed` : `${visibleLessons.filter(l=>l.status!=='locked').length} free`}
                                </span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.28rem', padding: '0.3rem 0.65rem', borderRadius: '0.55rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', cursor: 'pointer', fontSize: '0.68rem', color: 'rgba(255,255,255,0.45)' }}>
                                    All Lessons <ChevronRight size={11}/>
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            {visibleLessons.map((l, i) => <LessonCard key={l.num} lesson={l} index={i} onOpen={setOpenLesson}/>)}
                        </div>
                    </div>

                    {/* ── SMART LEARNING ── */}
                    <div style={{ marginBottom: '1.6rem' }}>
                        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'white', margin: '0 0 0.95rem' }}>Smart Learning System</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(195px,1fr))', gap: '0.7rem' }}>
                            {SMART.map((card, i) => (
                                <motion.div key={i}
                                    whileHover={{ y: -3, boxShadow: `0 10px 32px ${card.color}28` }}
                                    transition={{ duration: 0.18 }}
                                    style={{ borderRadius: '1rem', background: '#0f0d1e', border: `1px solid ${card.borderCol}`, padding: '1.2rem', cursor: 'pointer' }}>
                                    <div style={{ fontSize: '1.8rem', marginBottom: '0.6rem', filter: `drop-shadow(0 0 10px ${card.color}55)` }}>{card.emoji}</div>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'white', marginBottom: '0.3rem' }}>{card.label}</div>
                                    <div style={{ fontSize: '0.71rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.55 }}>{card.sub}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* ── REMEMBER CARD ── */}
                    <motion.div
                        whileHover={{ boxShadow: '0 0 55px rgba(139,92,246,0.22)' }}
                        transition={{ duration: 0.3 }}
                        style={{ borderRadius: '1.35rem', overflow: 'hidden', position: 'relative', border: '1px solid rgba(139,92,246,0.22)', minHeight: 210, boxShadow: '0 0 38px rgba(139,92,246,0.1)', background: '#07040f' }}>
                        <div style={{ position: 'absolute', inset: 0 }}>
                            <Mountain height={280} id="rem_mtn"/>
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(8,4,22,0.85) 0%, rgba(8,4,22,0.5) 45%, rgba(8,4,22,0.75) 100%)' }}/>
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(8,4,22,0.6) 0%, rgba(8,4,22,0.1) 60%, rgba(8,4,22,0.3) 100%)' }}/>
                        </div>
                        <div style={{ position: 'relative', zIndex: 1, padding: '2.2rem 2.2rem 2.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.42rem', marginBottom: '0.9rem' }}>
                                <span style={{ color: '#a78bfa', fontSize: '0.75rem', textShadow: '0 0 8px #a78bfa' }}>✦</span>
                                <span style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.18em', color: '#a78bfa', opacity: 0.9 }}>REMEMBER</span>
                            </div>
                            <h2 style={{ fontSize: 'clamp(1.35rem,3.2vw,1.85rem)', fontWeight: 900, color: 'white', margin: '0 0 0.65rem', lineHeight: 1.22, maxWidth: 440, textShadow: '0 2px 30px rgba(139,92,246,0.32)' }}>
                                You are not behind.<br/>You are building clarity<br/>one lesson at a time.
                            </h2>
                            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.42)', margin: 0, fontStyle: 'italic' }}>
                                Stay patient. Stay disciplined. Stay free.
                            </p>
                        </div>
                    </motion.div>

                    {/* end lessons tab */}
                    </>}

                </motion.div>
            </div>

            {/* ── MOBILE BOTTOM NAV ── */}
            <div className="md:hidden" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50, background: 'rgba(8,6,19,0.97)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderTop: '1px solid rgba(139,92,246,0.16)', display: 'flex', paddingBottom: 'calc(0.55rem + env(safe-area-inset-bottom))' }}>
                {[
                    { icon: Home,      label: 'Home',    active: false, href: '/' },
                    { icon: BookOpen,  label: 'Learn',   active: true,  href: '/Learn' },
                    { icon: Zap,       label: 'Act',     active: false, href: isSignedIn ? '/ProDashboard#execute' : '/login' },
                    { icon: BarChart2, label: 'Review',  active: false, href: isSignedIn ? '/ProDashboard#review' : '/login' },
                    { icon: Activity,  label: 'Tracker', active: false, href: isSignedIn ? '/Tracker' : '/login' },
                ].map(item => {
                    const Icon = item.icon;
                    return (
                        <Link key={item.label} to={item.href || '/'} style={{ textDecoration: 'none', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem', paddingTop: '0.52rem', cursor: 'pointer' }}>
                            <Icon size={18} color={item.active ? '#a78bfa' : 'rgba(255,255,255,0.28)'}/>
                            <span style={{ fontSize: '0.56rem', color: item.active ? '#a78bfa' : 'rgba(255,255,255,0.28)', fontWeight: item.active ? 600 : 400 }}>{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
