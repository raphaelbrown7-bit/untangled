import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Home as HomeIcon, BookOpen, Zap, BarChart2, Activity,
    Wrench, Settings, Bell, ChevronRight, Flame, Lock,
    CheckCircle2, Play, Trophy, Gem, ChevronDown
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import LearnHubOnboarding from '@/components/LearnHubOnboarding';

const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';

/* ── Cinematic Mountain SVG ──────────────────────────────────── */
function MountainSVG({ height = 220, uid = 'a' }) {
    const id = s => `${s}${uid}`;
    return (
        <svg viewBox="0 0 900 240" width="100%" height={height} preserveAspectRatio="xMidYMax slice" style={{ display: 'block' }}>
            <defs>
                <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#130228" /><stop offset="55%" stopColor="#0b0120" /><stop offset="100%" stopColor="#060010" />
                </linearGradient>
                <linearGradient id={id('ma')} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b0764" stopOpacity="0.9" /><stop offset="100%" stopColor="#0c001e" />
                </linearGradient>
                <linearGradient id={id('mb')} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4c1d95" stopOpacity="0.88" /><stop offset="100%" stopColor="#080010" />
                </linearGradient>
                <linearGradient id={id('mc')} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5b21b6" stopOpacity="0.82" /><stop offset="100%" stopColor="#0d0020" />
                </linearGradient>
                <linearGradient id={id('md')} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.7" /><stop offset="100%" stopColor="#1e003a" />
                </linearGradient>
                <radialGradient id={id('moon')} cx="78%" cy="16%" r="22%">
                    <stop offset="0%" stopColor="#ede9fe" stopOpacity="0.6" />
                    <stop offset="25%" stopColor="#a78bfa" stopOpacity="0.35" />
                    <stop offset="65%" stopColor="#6d28d9" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#0b0120" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={id('pk')} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.4" /><stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
                </radialGradient>
                <filter id={id('fog')}><feGaussianBlur stdDeviation="6" /></filter>
                <filter id={id('gl')}><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            <rect width="900" height="240" fill={`url(#${id('sky')})`} />
            {/* Stars */}
            {[[55,14],[115,7],[185,22],[270,9],[355,18],[440,5],[520,14],[615,9],[700,22],[780,12],[840,28],[95,36],[230,31],[390,38],[505,20],[660,33],[760,8]].map(([x,y],i)=>(
                <circle key={i} cx={x} cy={y} r={i%4===0?1.3:0.8} fill="white" opacity={0.35+(i%5)*0.1}/>
            ))}
            {/* Moon halo + body */}
            <ellipse cx="700" cy="40" rx="110" ry="80" fill={`url(#${id('moon')})`} />
            <circle cx="700" cy="38" r="14" fill="#ede9fe" opacity="0.72" filter={`url(#${id('gl')})`} />
            <circle cx="707" cy="34" r="11" fill="#0b0120" opacity="0.92" />
            {/* Fog back */}
            <ellipse cx="450" cy="165" rx="520" ry="60" fill="#2e0050" opacity="0.16" filter={`url(#${id('fog')})`} />
            {/* Layer 1 */}
            <path d="M0 150 L90 62 L175 105 L265 42 L360 88 L450 28 L540 72 L635 48 L720 95 L810 58 L900 80 L900 240 L0 240Z" fill={`url(#${id('ma')})`} opacity="0.52" />
            {/* Layer 2 */}
            <path d="M0 170 L70 98 L145 128 L220 72 L310 115 L395 60 L480 100 L570 74 L660 118 L745 82 L840 108 L900 94 L900 240 L0 240Z" fill={`url(#${id('mb')})`} opacity="0.76" />
            <circle cx="395" cy="60" r="30" fill={`url(#${id('pk')})`} filter={`url(#${id('fog')})`} />
            {/* Layer 3 */}
            <path d="M0 190 L60 140 L125 160 L195 110 L270 148 L345 120 L425 138 L510 112 L595 140 L670 118 L755 142 L830 125 L900 138 L900 240 L0 240Z" fill={`url(#${id('mc')})`} opacity="0.9" />
            {/* Layer 4 foreground */}
            <path d="M0 212 L55 178 L105 195 L165 160 L225 182 L295 162 L365 185 L435 166 L510 188 L580 170 L645 190 L715 174 L780 192 L845 178 L900 186 L900 240 L0 240Z" fill={`url(#${id('md')})`} />
            {/* Fog fore */}
            <ellipse cx="450" cy="228" rx="550" ry="30" fill="#060010" opacity="0.6" filter={`url(#${id('fog')})`} />
            <rect x="0" y="232" width="900" height="8" fill="#060010" opacity="0.75" />
        </svg>
    );
}

/* ── Animated Progress Ring ──────────────────────────────────── */
function ProgressRing({ pct = 67, size = 120, stroke = 10 }) {
    const r = (size - stroke * 2) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ - (pct / 100) * circ;
    return (
        <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
            <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', position: 'absolute', inset: 0 }}>
                <defs>
                    <linearGradient id="rg" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#6d28d9" /><stop offset="100%" stopColor="#c4b5fd" />
                    </linearGradient>
                </defs>
                <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(139,92,246,0.13)" strokeWidth={stroke} />
                <motion.circle cx={size/2} cy={size/2} r={r} fill="none" stroke="url(#rg)" strokeWidth={stroke} strokeLinecap="round"
                    strokeDasharray={circ} initial={{ strokeDashoffset: circ }} animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    style={{ filter: 'drop-shadow(0 0 7px rgba(139,92,246,0.75))' }} />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.1rem' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#c4b5fd', lineHeight: 1 }}>{pct}%</span>
                <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.38)', letterSpacing: '0.06em' }}>Complete</span>
            </div>
        </div>
    );
}

/* ── Sidebar ─────────────────────────────────────────────────── */
const NAV_MAIN = [
    { icon: HomeIcon, label: 'Home', href: '/' },
    { icon: BookOpen, label: 'Learn', href: '/LearnHub', active: true },
    { icon: Zap, label: 'Act', href: '/ProDashboard#execute' },
    { icon: BarChart2, label: 'Review', href: '/ProDashboard#review' },
    { icon: Activity, label: 'Tracker', href: '/ProDashboard#dashboard' },
];
const NAV_SEC = [
    { icon: Wrench, label: 'Resources', href: '/Resources' },
    { icon: Settings, label: 'Settings', href: '/AdvancedSettings' },
];

function Sidebar({ isSignedIn }) {
    const navTo = (href) => (!isSignedIn && (href.startsWith('/ProDashboard') || href === '/Tracker' || href === '/Resources' || href === '/AdvancedSettings')) ? '/login' : href;
    return (
        <div style={{ width: 220, flexShrink: 0, background: '#0a0614', borderRight: '1px solid rgba(139,92,246,0.13)', display: 'flex', flexDirection: 'column', height: '100vh', position: 'sticky', top: 0, overflowY: 'auto' }}>
            {/* Logo */}
            <div style={{ padding: '1.5rem 1.25rem 1rem', borderBottom: '1px solid rgba(139,92,246,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{ width: 36, height: 36, borderRadius: '0.65rem', background: 'linear-gradient(135deg,#7c3aed,#4c1d95)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 18px rgba(139,92,246,0.5)' }}>
                        <Gem size={16} color="white" />
                    </div>
                    <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'white', letterSpacing: '0.06em' }}>UNTANGLED</span>
                </div>
            </div>
            {/* Nav */}
            <nav style={{ padding: '0.75rem 0.65rem', flex: 1 }}>
                {NAV_MAIN.map(item => {
                    const Icon = item.icon;
                    return (
                        <Link key={item.label} to={navTo(item.href)} style={{ textDecoration: 'none' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.6rem 0.75rem', borderRadius: '0.65rem', marginBottom: '0.2rem', background: item.active ? 'rgba(139,92,246,0.18)' : 'transparent', border: item.active ? '1px solid rgba(139,92,246,0.42)' : '1px solid transparent', boxShadow: item.active ? '0 0 14px rgba(139,92,246,0.28)' : 'none', transition: 'all 0.2s' }}>
                                <Icon size={16} color={item.active ? '#a78bfa' : 'rgba(255,255,255,0.38)'} />
                                <span style={{ fontSize: '0.82rem', fontWeight: item.active ? 600 : 400, color: item.active ? 'white' : 'rgba(255,255,255,0.44)' }}>{item.label}</span>
                            </div>
                        </Link>
                    );
                })}
                <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: '0.75rem 0' }} />
                {NAV_SEC.map(item => {
                    const Icon = item.icon;
                    return (
                        <Link key={item.label} to={navTo(item.href)} style={{ textDecoration: 'none' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.6rem 0.75rem', borderRadius: '0.65rem', marginBottom: '0.2rem' }}>
                                <Icon size={16} color="rgba(255,255,255,0.32)" />
                                <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.38)' }}>{item.label}</span>
                            </div>
                        </Link>
                    );
                })}
                {/* Progress card */}
                <div style={{ margin: '1rem 0 0.6rem', padding: '0.9rem', borderRadius: '0.9rem', background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)' }}>
                    <div style={{ fontSize: '0.57rem', fontWeight: 700, letterSpacing: '0.13em', color: '#a78bfa', marginBottom: '0.4rem' }}>YOUR PROGRESS</div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.3rem', marginBottom: '0.1rem' }}>
                        <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#a78bfa', lineHeight: 1 }}>67%</span>
                        <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.38)' }}>Complete</span>
                    </div>
                    <div style={{ height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.07)', overflow: 'hidden', margin: '0.45rem 0 0.4rem' }}>
                        <motion.div initial={{ width: 0 }} animate={{ width: '67%' }} transition={{ duration: 1.3, ease: 'easeOut' }}
                            style={{ height: '100%', background: 'linear-gradient(90deg,#6d28d9,#a78bfa)', borderRadius: 999, boxShadow: '0 0 8px rgba(139,92,246,0.6)' }} />
                    </div>
                    <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)' }}>8 of 12 Lessons</div>
                </div>
                {/* Streak card */}
                <div style={{ padding: '0.85rem', borderRadius: '0.9rem', background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.22)', marginBottom: '0.6rem' }}>
                    <div style={{ fontSize: '0.57rem', fontWeight: 700, letterSpacing: '0.13em', color: '#f59e0b', marginBottom: '0.35rem' }}>CURRENT STREAK</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Flame size={18} color="#f59e0b" />
                        <div>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
                                <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#fbbf24', lineHeight: 1 }}>12</span>
                                <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.38)' }}>Days</span>
                            </div>
                            <div style={{ fontSize: '0.62rem', color: '#f59e0b', fontWeight: 600 }}>Keep it up!</div>
                        </div>
                    </div>
                </div>
                {/* Upgrade card */}
                <div style={{ padding: '0.9rem', borderRadius: '0.9rem', background: 'linear-gradient(135deg,rgba(245,158,11,0.1),rgba(217,119,6,0.07))', border: '1px solid rgba(245,158,11,0.25)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.55rem' }}>
                        <Trophy size={15} color="#f59e0b" />
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'white', lineHeight: 1.3 }}>Upgrade to UNTANGLED PRO</span>
                    </div>
                    {['Advanced Tools','Exclusive Content','Priority Support'].map(b => (
                        <div key={b} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.28rem' }}>
                            <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#f59e0b', flexShrink: 0 }} />
                            <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)' }}>{b}</span>
                        </div>
                    ))}
                    <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => window.location.href = '/ChoosePlan'} style={{ marginTop: '0.65rem', width: '100%', padding: '0.45rem', borderRadius: '0.6rem', background: 'linear-gradient(135deg,#f59e0b,#d97706)', border: 'none', cursor: 'pointer', fontSize: '0.73rem', fontWeight: 700, color: '#0a0614' }}>
                        Upgrade Now ✦
                    </motion.button>
                </div>
            </nav>
            {/* Mountain quote */}
            <div style={{ margin: '0.75rem', borderRadius: '1rem', overflow: 'hidden', border: '1px solid rgba(139,92,246,0.22)', position: 'relative', flexShrink: 0 }}>
                <MountainSVG height={100} uid="side" />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,0,16,0.97) 0%, rgba(6,0,16,0.55) 65%, transparent 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0.8rem' }}>
                    <span style={{ color: '#a78bfa', fontSize: '0.75rem', marginBottom: '0.28rem' }}>✦</span>
                    <p style={{ fontSize: '0.66rem', color: 'rgba(255,255,255,0.68)', lineHeight: 1.65, margin: 0, fontStyle: 'italic' }}>Stay patient.<br />Stay disciplined.<br />Stay free.</p>
                </div>
            </div>
        </div>
    );
}

/* ── Stage tabs data ─────────────────────────────────────────── */
const STAGES = [
    { id: 'foundation', icon: '⭐', label: 'Foundation', sub: 'Start Here' },
    { id: 'system',     icon: '🧭', label: 'System',     sub: 'Clarity Loop' },
    { id: 'execution',  icon: '⚡', label: 'Execution',  sub: 'Plan & Act', active: true },
    { id: 'protection', icon: '🛡️', label: 'Protection', sub: 'Stay Safe' },
    { id: 'legacy',     icon: '👑', label: 'Legacy',     sub: 'Long-Term' },
];

/* ── Lesson data ─────────────────────────────────────────────── */
const LESSONS = [
    { num: 7,  icon: '📋', iconBg: 'rgba(34,197,94,0.18)',   iconBorder: 'rgba(34,197,94,0.3)',    title: 'Build Your First Plan',       sub: 'Turn understanding into a simple personal strategy.',       tags: ['Plan','Structure'],               status: 'completed' },
    { num: 8,  icon: '🧠', iconBg: 'rgba(139,92,246,0.18)',  iconBorder: 'rgba(139,92,246,0.35)',  title: 'Execute Without Emotion',     sub: 'Master discipline. Follow your plan. Win in any market condition.', tags: ['Discipline','Execution','Mindset'], status: 'inprogress', pct: 67 },
    { num: 9,  icon: '💰', iconBg: 'rgba(245,158,11,0.18)',  iconBorder: 'rgba(245,158,11,0.3)',   title: 'Manage Your Profits',         sub: 'Protect what you earn. Grow what you keep.',               tags: ['Profits','Capital'],              status: 'available' },
    { num: 10, icon: '🛡️', iconBg: 'rgba(239,68,68,0.18)',   iconBorder: 'rgba(239,68,68,0.3)',    title: 'Avoid Scams & Bad Projects',  sub: 'Spot red flags before they cost you money.',               tags: ['Safety','Research'],              status: 'available' },
    { num: 11, icon: '🌅', iconBg: 'rgba(59,130,246,0.18)',  iconBorder: 'rgba(59,130,246,0.3)',   title: 'Think Long-Term',             sub: 'Build wealth with patience, not pressure.',                 tags: ['Wealth','Patience'],              status: 'locked' },
    { num: 12, icon: '💎', iconBg: 'rgba(139,92,246,0.18)',  iconBorder: 'rgba(139,92,246,0.3)',   title: 'Build Generational Wealth',   sub: 'Create something that outlives you.',                       tags: ['Legacy','Family'],                status: 'locked' },
];

const SMART = [
    { icon: '🧠', title: 'Understand First',    body: 'Learn the market before you act in the market.', color: '#22c55e', bg: 'rgba(34,197,94,0.07)',  border: 'rgba(34,197,94,0.24)'  },
    { icon: '🧭', title: 'Move With Structure', body: 'Use lessons to guide decisions, not emotion.',   color: '#3b82f6', bg: 'rgba(59,130,246,0.07)', border: 'rgba(59,130,246,0.24)' },
    { icon: '🏆', title: 'Build Long-Term',     body: 'Small disciplined steps become real confidence.',color: '#f59e0b', bg: 'rgba(245,158,11,0.07)', border: 'rgba(245,158,11,0.24)' },
];

function Tag({ label }) {
    return <span style={{ fontSize: '0.58rem', fontWeight: 600, padding: '0.18rem 0.52rem', borderRadius: 999, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.44)' }}>{label}</span>;
}

function StatusBadge({ status, pct }) {
    if (status === 'completed') return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem', fontSize: '0.63rem', fontWeight: 700, color: '#22c55e', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.28)', padding: '0.22rem 0.7rem', borderRadius: 999, whiteSpace: 'nowrap' }}>
            <CheckCircle2 size={10} /> Completed
        </span>
    );
    if (status === 'inprogress') return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem', fontSize: '0.63rem', fontWeight: 700, color: '#a78bfa', background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.32)', padding: '0.22rem 0.7rem', borderRadius: 999, whiteSpace: 'nowrap' }}>
            <Play size={9} /> In Progress {pct}%
        </span>
    );
    if (status === 'available') return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem', fontSize: '0.63rem', fontWeight: 700, color: '#60a5fa', background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.24)', padding: '0.22rem 0.7rem', borderRadius: 999, whiteSpace: 'nowrap' }}>
            ○ Available
        </span>
    );
    return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem', fontSize: '0.63rem', fontWeight: 600, color: 'rgba(255,255,255,0.28)', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', padding: '0.22rem 0.7rem', borderRadius: 999, whiteSpace: 'nowrap' }}>
            <Lock size={9} /> Locked
        </span>
    );
}

/* ── Lesson Progress Bar ─────────────────────────────────────── */
function LessonProgressBar({ completed, total = 12 }) {
    const pct = Math.round((completed / total) * 100);
    const segments = Array.from({ length: total }, (_, i) => i < completed);
    return (
        <div style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: '1rem', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                <div>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'white' }}>Your Progress</span>
                    <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.38)', marginLeft: '0.5rem' }}>{completed} of {total} lessons complete</span>
                </div>
                <span style={{ fontSize: '1rem', fontWeight: 900, color: '#a78bfa' }}>{pct}%</span>
            </div>
            {/* Segmented bar */}
            <div style={{ display: 'flex', gap: '0.18rem', marginBottom: '0.4rem' }}>
                {segments.map((done, i) => (
                    <motion.div key={i}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: i * 0.04, duration: 0.25, ease: 'easeOut' }}
                        style={{
                            flex: 1, height: 6, borderRadius: 3,
                            background: done ? 'linear-gradient(90deg,#7c3aed,#a78bfa)' : 'rgba(255,255,255,0.07)',
                            boxShadow: done ? '0 0 6px rgba(139,92,246,0.5)' : 'none',
                            transformOrigin: 'left',
                        }}
                    />
                ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.22)' }}>Lesson 1</span>
                <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.22)' }}>Lesson 12</span>
            </div>
        </div>
    );
}

/* ── Page ────────────────────────────────────────────────────── */
export default function LearnHub() {
    const [activeStage, setActiveStage] = useState('execution');
    const [showOnboarding, setShowOnboarding] = useState(false);

    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try { return await base44.auth.me(); } catch { return null; }
        },
    });

    const { data: progress } = useQuery({
        queryKey: ['userProgress', user?.email],
        queryFn: async () => {
            const results = await base44.entities.UserProgress.filter({ user_email: user.email });
            return results[0] || null;
        },
        enabled: !!user?.email,
    });

    useEffect(() => {
        if (progress !== undefined && !progress?.learnhub_onboarding_seen) {
            setShowOnboarding(true);
        }
    }, [progress]);

    // Calculate real completed lessons from pillars (2 lessons per pillar)
    const completedPillars = [
        progress?.pillar_1_completed,
        progress?.pillar_2_completed,
        progress?.pillar_3_completed,
        progress?.pillar_4_completed,
        progress?.pillar_5_completed,
    ].filter(Boolean).length;
    const completedLessons = completedPillars * 2;

    return (
        <>
        <AnimatePresence>
            {showOnboarding && <LearnHubOnboarding onDismiss={() => setShowOnboarding(false)} />}
        </AnimatePresence>

        <div style={{ display: 'flex', minHeight: '100vh', background: '#080613', fontFamily: ff, color: 'white' }}>
            {/* Sidebar desktop */}
            <div className="hidden md:flex"><Sidebar isSignedIn={!!user} /></div>

            {/* Scroll area */}
            <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
                    style={{ maxWidth: 900, margin: '0 auto', padding: '1.5rem 1.1rem', paddingBottom: 'calc(110px + env(safe-area-inset-bottom))' }}>

                    {/* ── HEADER ── */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.75rem' }}>
                        <div>
                            <h1 style={{ fontSize: 'clamp(1.25rem,4vw,1.72rem)', fontWeight: 800, margin: 0, lineHeight: 1.2 }}>Continue Learning, Raphael 👋</h1>
                            <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.38)', margin: '0.3rem 0 0' }}>Knowledge compounds. Master your edge.</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                            <div style={{ position: 'relative', cursor: 'pointer' }}>
                                <Bell size={20} color="rgba(255,255,255,0.45)" />
                                <div style={{ position: 'absolute', top: -2, right: -2, width: 7, height: 7, borderRadius: '50%', background: '#8b5cf6', boxShadow: '0 0 6px #8b5cf6' }} />
                            </div>
                            <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg,#7c3aed,#4c1d95)', border: '2px solid rgba(139,92,246,0.48)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', fontWeight: 800, boxShadow: '0 0 14px rgba(139,92,246,0.38)' }}>R</div>
                        </div>
                    </div>

                    {/* ── LESSON PROGRESS BAR ── */}
                    <LessonProgressBar completed={completedLessons} total={12} />

                    {/* ── HERO CARD ── */}
                    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}
                        style={{ borderRadius: '1.25rem', overflow: 'hidden', border: '1px solid rgba(139,92,246,0.38)', position: 'relative', minHeight: 220, marginBottom: '1.75rem', boxShadow: '0 0 55px rgba(139,92,246,0.22)', background: '#06000e' }}>
                        <div style={{ position: 'absolute', inset: 0 }}>
                            <MountainSVG height={320} uid="hero" />
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(108deg, rgba(6,0,16,0.97) 0%, rgba(6,0,16,0.9) 42%, rgba(6,0,16,0.55) 100%)' }} />
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(6,0,16,0.4) 0%, transparent 50%, rgba(6,0,16,0.55) 100%)' }} />
                        </div>
                        <div style={{ position: 'relative', zIndex: 1, padding: '2.25rem 2rem', display: 'flex', gap: '2.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                            {/* Left */}
                            <div style={{ flex: 1, minWidth: 210 }}>
                                <div style={{ fontSize: '0.59rem', fontWeight: 700, letterSpacing: '0.17em', color: '#a78bfa', marginBottom: '0.65rem' }}>CURRENT LESSON</div>
                                <h2 style={{ fontSize: 'clamp(1.4rem,3.8vw,1.9rem)', fontWeight: 900, margin: '0 0 0.65rem', lineHeight: 1.14 }}>Execute Without Emotion</h2>
                                <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.48)', lineHeight: 1.7, margin: '0 0 1rem' }}>Master discipline. Follow your plan. Win in any market condition.</p>
                                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.3rem' }}>
                                    {['Discipline','Execution','Mindset'].map(t => (
                                        <span key={t} style={{ fontSize: '0.62rem', fontWeight: 600, padding: '0.26rem 0.72rem', borderRadius: 999, background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.32)', color: '#4ade80' }}>{t}</span>
                                    ))}
                                </div>
                                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                                    onClick={() => window.location.href = user ? '/ProDashboard#learn' : '/login'}
                                    style={{ padding: '0.75rem 1.6rem', borderRadius: '0.8rem', background: 'linear-gradient(135deg,#7c3aed,#5b21b6)', border: 'none', cursor: 'pointer', fontSize: '0.86rem', fontWeight: 700, color: 'white', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', boxShadow: '0 0 28px rgba(124,58,237,0.6)' }}>
                                    {user ? 'Continue Lesson' : 'Sign In to Continue'} <ChevronRight size={15} />
                                </motion.button>
                            </div>
                            {/* Right ring */}
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }}>
                                <ProgressRing pct={67} size={120} stroke={10} />
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.76rem', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>Lesson 8 of 12</div>
                                    <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', marginTop: '0.12rem' }}>Execution Stage</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* ── STAGE TABS ── */}
                    <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', marginBottom: '1.6rem', paddingBottom: '0.25rem' }} className="hide-scrollbar">
                        {STAGES.map(s => {
                            const on = s.id === activeStage;
                            return (
                                <motion.button key={s.id} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                                    onClick={() => setActiveStage(s.id)}
                                    style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.12rem', padding: '0.65rem 1.15rem', borderRadius: '0.8rem', cursor: 'pointer', border: on ? '1px solid rgba(139,92,246,0.45)' : '1px solid rgba(255,255,255,0.09)', background: on ? 'rgba(139,92,246,0.18)' : 'rgba(255,255,255,0.03)', boxShadow: on ? '0 0 18px rgba(139,92,246,0.32)' : 'none', transition: 'all 0.2s' }}>
                                    <span style={{ fontSize: '1.05rem' }}>{s.icon}</span>
                                    <span style={{ fontSize: '0.8rem', fontWeight: on ? 700 : 400, color: on ? '#c4b5fd' : 'rgba(255,255,255,0.42)' }}>{s.label}</span>
                                    <span style={{ fontSize: '0.6rem', color: on ? 'rgba(196,181,253,0.6)' : 'rgba(255,255,255,0.26)', fontWeight: 400 }}>{s.sub}</span>
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* ── LESSON LIST ── */}
                    <div style={{ marginBottom: '1.8rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'white', margin: 0 }}>Execution Lessons</h2>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)' }}>7 of 12 Completed</span>
                                <button style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.5rem', padding: '0.28rem 0.65rem', cursor: 'pointer' }}>
                                    All Lessons <ChevronDown size={11} />
                                </button>
                            </div>
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', margin: '0 0 1rem' }}>Follow the path one step at a time.</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                            {LESSONS.map(lesson => {
                                const locked = lesson.status === 'locked';
                                const active = lesson.status === 'inprogress';
                                return (
                                    <motion.div key={lesson.num}
                                        whileHover={!locked ? { y: -2, boxShadow: '0 8px 32px rgba(139,92,246,0.2)' } : {}}
                                        transition={{ duration: 0.18 }}
                                        style={{ borderRadius: '1rem', background: '#12101e', border: active ? '1px solid rgba(139,92,246,0.4)' : '1px solid rgba(255,255,255,0.07)', padding: '1rem 1.2rem', opacity: locked ? 0.55 : 1, cursor: locked ? 'not-allowed' : 'pointer', boxShadow: active ? '0 0 22px rgba(139,92,246,0.15)' : 'none' }}>
                                        <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                                            {/* Icon box */}
                                            <div style={{ width: 50, height: 50, borderRadius: '0.8rem', flexShrink: 0, background: locked ? 'rgba(255,255,255,0.04)' : lesson.iconBg, border: `1px solid ${locked ? 'rgba(255,255,255,0.08)' : lesson.iconBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.35rem' }}>
                                                {locked ? <Lock size={15} color="rgba(255,255,255,0.25)" /> : lesson.icon}
                                            </div>
                                            {/* Content */}
                                            <div style={{ flex: 1, minWidth: 0 }}>
                                                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
                                                    <div style={{ minWidth: 0 }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.18rem' }}>
                                                            <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.26)', fontWeight: 600 }}>#{lesson.num}</span>
                                                            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: locked ? 'rgba(255,255,255,0.36)' : 'white' }}>{lesson.title}</span>
                                                        </div>
                                                        <p style={{ fontSize: '0.73rem', color: 'rgba(255,255,255,0.42)', margin: '0 0 0.45rem', lineHeight: 1.55 }}>{lesson.sub}</p>
                                                        <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                                                            {lesson.tags.map(t => <Tag key={t} label={t} />)}
                                                        </div>
                                                    </div>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexShrink: 0 }}>
                                                        <StatusBadge status={lesson.status} pct={lesson.pct} />
                                                        {!locked && <ChevronRight size={14} color="rgba(255,255,255,0.2)" />}
                                                    </div>
                                                </div>
                                                {active && (
                                                    <div style={{ marginTop: '0.65rem', height: 3, borderRadius: 999, background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                                                        <motion.div initial={{ width: 0 }} animate={{ width: `${lesson.pct}%` }} transition={{ duration: 1.3, ease: 'easeOut' }}
                                                            style={{ height: '100%', background: 'linear-gradient(90deg,#6d28d9,#a78bfa)', borderRadius: 999, boxShadow: '0 0 7px rgba(139,92,246,0.62)' }} />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* ── SMART LEARNING SYSTEM ── */}
                    <div style={{ marginBottom: '1.8rem' }}>
                        <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'white', marginBottom: '0.9rem' }}>Smart Learning System</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(195px,1fr))', gap: '0.75rem' }}>
                            {SMART.map(c => (
                                <motion.div key={c.title} whileHover={{ y: -2, boxShadow: `0 8px 28px ${c.border}` }} transition={{ duration: 0.18 }}
                                    style={{ borderRadius: '1rem', background: c.bg, border: `1px solid ${c.border}`, padding: '1.15rem' }}>
                                    <div style={{ fontSize: '1.55rem', marginBottom: '0.55rem' }}>{c.icon}</div>
                                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'white', marginBottom: '0.32rem' }}>{c.title}</div>
                                    <div style={{ fontSize: '0.73rem', color: 'rgba(255,255,255,0.47)', lineHeight: 1.62 }}>{c.body}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* ── REMEMBER CARD ── */}
                    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}
                        style={{ borderRadius: '1.25rem', overflow: 'hidden', border: '1px solid rgba(139,92,246,0.3)', position: 'relative', minHeight: 180, background: '#06000e', boxShadow: '0 0 38px rgba(139,92,246,0.17)' }}>
                        <div style={{ position: 'absolute', inset: 0 }}>
                            <MountainSVG height={300} uid="rem" />
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(6,0,16,0.92) 0%, rgba(6,0,16,0.75) 55%, rgba(6,0,16,0.55) 100%)' }} />
                        </div>
                        <div style={{ position: 'relative', zIndex: 1, padding: '2.25rem 2rem 2.5rem' }}>
                            <div style={{ fontSize: '0.59rem', fontWeight: 700, letterSpacing: '0.17em', color: '#a78bfa', marginBottom: '0.85rem' }}>✦ REMEMBER</div>
                            <p style={{ fontSize: 'clamp(1.1rem,3vw,1.45rem)', fontWeight: 800, color: 'white', lineHeight: 1.58, margin: '0 0 0.75rem', maxWidth: 480 }}>
                                You are not behind.<br />You are building clarity<br />one lesson at a time.
                            </p>
                            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', fontStyle: 'italic', margin: 0 }}>
                                Stay patient. Stay disciplined. Stay free.
                            </p>
                        </div>
                    </motion.div>

                </motion.div>
            </div>

            {/* ── MOBILE BOTTOM NAV ── */}

            <div className="md:hidden flex" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50, background: 'rgba(8,6,19,0.97)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)', borderTop: '1px solid rgba(139,92,246,0.16)', padding: `0.5rem 0 calc(0.5rem + env(safe-area-inset-bottom))` }}>
                {[
                    { icon: HomeIcon,  label: 'Home',    href: '/' },
                    { icon: BookOpen,  label: 'Learn',   href: '/LearnHub', active: true },
                    { icon: Zap,       label: 'Act',     href: user ? '/ProDashboard#execute' : '/login' },
                    { icon: BarChart2, label: 'Review',  href: user ? '/ProDashboard#review' : '/login' },
                    { icon: Activity,  label: 'Tracker', href: user ? '/ProDashboard#dashboard' : '/login' },
                ].map(item => {
                    const Icon = item.icon;
                    return (
                        <Link key={item.label} to={item.href} style={{ textDecoration: 'none', flex: 1 }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.22rem', padding: '0.35rem 0' }}>
                                <Icon size={19} color={item.active ? '#a78bfa' : 'rgba(255,255,255,0.32)'} />
                                <span style={{ fontSize: '0.6rem', color: item.active ? '#a78bfa' : 'rgba(255,255,255,0.32)', fontWeight: item.active ? 600 : 400 }}>{item.label}</span>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
        </>
    );
}