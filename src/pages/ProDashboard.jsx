import { useState, useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, Lock, Library, ChevronRight, Play, Star, Compass, Zap as ZapIcon, Shield, Crown, Flame } from 'lucide-react';
import PersonalizedLearningPath from '@/components/PersonalizedLearningPath';
import MarketOrientation from '@/components/MarketOrientation';
import VolatilityMode from '@/components/VolatilityMode';
import OnboardingFlow from '@/components/OnboardingFlow';
import ProOnboarding from '@/components/ProOnboarding';
import ProWalkthrough from '@/components/ProWalkthrough';
import AIRecommendations from '@/components/AIRecommendations';
import MyProfitPlan from '@/components/profitplan/MyProfitPlan';
import { useSmartAlerts } from '@/components/smartalerts/useSmartAlerts';
import { useAssetAlerts } from '@/components/smartalerts/useAssetAlerts';
import ScenarioPlaybooks from '@/components/guidance/ScenarioPlaybooks';
import WeeklyReview from '@/components/guidance/WeeklyReview';
import PortfolioReview from '@/components/guidance/PortfolioReview';
import DecisionChecklist from '@/components/guidance/DecisionChecklist';
import NotesJournal from '@/components/guidance/NotesJournal';
import ExecuteFlow from '@/components/guidance/ExecuteFlow';
import ActPage from '@/components/guidance/ActPage';
import LearnTab from '@/components/learn/LearnTab';
import ReviewTab from '@/components/review/ReviewTab';
import LessonModal from '@/components/modals/LessonModal';
import StructuralIntelligenceFeed from '@/components/intelligence/StructuralIntelligenceFeed';
import LiveMarketTracker from '@/components/intelligence/LiveMarketTracker';
import BuyZoneTracker from '@/components/intelligence/BuyZoneTracker';
import CryptoNewsFilter from '@/components/intelligence/CryptoNewsFilter';
import PersonalWatchlist from '@/components/intelligence/PersonalWatchlist';
import AskUntangled from '@/components/AskUntangled';
import TodayActionPlan from '@/components/act/TodayActionPlan';
import LearnHubOnboarding from '@/components/LearnHubOnboarding';

const HASH_TO_TAB = { '#dashboard': 'dashboard', '#learn': 'learn', '#execute': 'execute', '#review': 'review', '#ask': 'ask', '#watchlist': 'watchlist' };

const ff = '"Inter", ui-sans-serif, system-ui, sans-serif';

function Mountain({ height = 200, id: uid = 'mtn' }) {
    return (
        <svg viewBox="0 0 1000 320" width="100%" height={height} preserveAspectRatio="xMidYMax slice" style={{ display: 'block' }}>
            <defs>
                <linearGradient id={`${uid}_sky`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0e0030"/><stop offset="50%" stopColor="#1a0045"/><stop offset="100%" stopColor="#0a001e"/>
                </linearGradient>
                <linearGradient id={`${uid}_b1`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4c1d95"/><stop offset="100%" stopColor="#1e0040"/>
                </linearGradient>
                <linearGradient id={`${uid}_b2`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5b21b6"/><stop offset="100%" stopColor="#270050"/>
                </linearGradient>
                <linearGradient id={`${uid}_b3`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6d28d9"/><stop offset="100%" stopColor="#3b0764"/>
                </linearGradient>
                <linearGradient id={`${uid}_b4`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed"/><stop offset="100%" stopColor="#4c1d95"/>
                </linearGradient>
                <linearGradient id={`${uid}_floor`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b0764"/><stop offset="100%" stopColor="#1a0030"/>
                </linearGradient>
                <radialGradient id={`${uid}_moon`} cx="75%" cy="18%" r="22%">
                    <stop offset="0%" stopColor="#ede9fe" stopOpacity="0.9"/>
                    <stop offset="25%" stopColor="#c4b5fd" stopOpacity="0.45"/>
                    <stop offset="65%" stopColor="#6d28d9" stopOpacity="0.15"/>
                    <stop offset="100%" stopColor="#0e0030" stopOpacity="0"/>
                </radialGradient>
                <radialGradient id={`${uid}_pk`} cx="50%" cy="30%" r="60%">
                    <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.55"/><stop offset="100%" stopColor="#c4b5fd" stopOpacity="0"/>
                </radialGradient>
                <radialGradient id={`${uid}_mist`} cx="50%" cy="80%" r="55%">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.35"/><stop offset="100%" stopColor="#8b5cf6" stopOpacity="0"/>
                </radialGradient>
                <filter id={`${uid}_glow`}><feGaussianBlur stdDeviation="6"/></filter>
                <filter id={`${uid}_glow2`}><feGaussianBlur stdDeviation="3"/></filter>
                <filter id={`${uid}_glow12`}><feGaussianBlur stdDeviation="12"/></filter>
            </defs>
            <rect width="1000" height="320" fill={`url(#${uid}_sky)`}/>
            {[[48,15],[115,9],[195,22],[285,6],[368,17],[455,10],[538,25],[618,8],[705,18],[788,12],[858,28],[93,36],[238,30],[415,38],[578,24],[728,42],[168,48],[345,44],[820,19],[960,14],[505,48]].map(([x,y],i)=>(
                <circle key={i} cx={x} cy={y} r={i%3===0?1.5:i%5===0?1.1:0.7} fill="#ddd6fe" opacity={0.2+((i*13)%9)*0.07}/>
            ))}
            <ellipse cx="750" cy="55" rx="140" ry="90" fill={`url(#${uid}_moon)`}/>
            <circle cx="750" cy="52" r="19" fill="#f5f0ff" opacity="0.9" filter={`url(#${uid}_glow2)`}/>
            <circle cx="750" cy="52" r="16" fill="#ede9fe" opacity="0.95"/>
            <circle cx="758" cy="48" r="12" fill="#1a0045" opacity="0.3"/>
            <ellipse cx="500" cy="280" rx="700" ry="100" fill={`url(#${uid}_mist)`} filter={`url(#${uid}_glow12)`}/>
            <path d="M0 200 L55 130 L110 160 L180 85 L255 135 L330 72 L410 118 L485 80 L560 108 L635 68 L710 100 L785 60 L860 92 L930 55 L1000 78 L1000 320 L0 320Z" fill={`url(#${uid}_b1)`}/>
            <ellipse cx="785" cy="60" rx="35" ry="18" fill={`url(#${uid}_pk)`} filter={`url(#${uid}_glow)`}/>
            <ellipse cx="485" cy="80" rx="28" ry="14" fill={`url(#${uid}_pk)`} filter={`url(#${uid}_glow)`}/>
            <path d="M0 220 L70 155 L130 178 L205 105 L280 155 L355 92 L435 138 L510 100 L585 130 L660 95 L735 125 L810 88 L885 118 L950 90 L1000 105 L1000 320 L0 320Z" fill={`url(#${uid}_b2)`}/>
            <path d="M0 248 L60 188 L115 210 L185 155 L250 192 L320 140 L400 178 L470 148 L545 175 L615 148 L685 172 L755 145 L825 168 L895 148 L955 162 L1000 155 L1000 320 L0 320Z" fill={`url(#${uid}_b3)`}/>
            <ellipse cx="500" cy="255" rx="700" ry="28" fill="#5b21b6" opacity="0.18" filter={`url(#${uid}_glow)`}/>
            <path d="M0 278 L45 252 L95 265 L150 242 L210 260 L275 238 L345 258 L415 242 L490 262 L560 244 L630 264 L700 248 L770 266 L840 250 L910 268 L960 255 L1000 260 L1000 320 L0 320Z" fill={`url(#${uid}_b4)`}/>
            <path d="M0 295 L1000 295 L1000 320 L0 320Z" fill={`url(#${uid}_floor)`}/>
            <ellipse cx="500" cy="300" rx="600" ry="35" fill="#7c3aed" opacity="0.12" filter={`url(#${uid}_glow12)`}/>
        </svg>
    );
}

function ProgressRingLearn({ pct = 67, size = 148, stroke = 11 }) {
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const dash = circ * (pct / 100);
    return (
        <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
            <div style={{ position: 'absolute', inset: -10, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.22) 0%, transparent 70%)', pointerEvents: 'none' }}/>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)', position: 'absolute', inset: 0 }}>
                <defs>
                    <linearGradient id="rg_pro" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#4c1d95"/>
                        <stop offset="50%" stopColor="#8b5cf6"/>
                        <stop offset="100%" stopColor="#c4b5fd"/>
                    </linearGradient>
                </defs>
                <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(139,92,246,0.1)" strokeWidth={stroke}/>
                <motion.circle cx={size/2} cy={size/2} r={r} fill="none"
                    stroke="url(#rg_pro)" strokeWidth={stroke} strokeLinecap="round"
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

const LEARN_STAGES = [
    { id: 'foundation', label: 'Foundation', sub: 'Start Here',   Icon: Star    },
    { id: 'system',     label: 'System',     sub: 'Clarity Loop', Icon: Compass },
    { id: 'execution',  label: 'Execution',  sub: 'Plan & Act',   Icon: ZapIcon },
    { id: 'protection', label: 'Protection', sub: 'Stay Safe',    Icon: Shield  },
    { id: 'legacy',     label: 'Legacy',     sub: 'Long-Term',    Icon: Crown   },
];

const LEARN_LESSONS = [
    { num: 7,  emoji: '📋', title: 'Build Your First Plan',       sub: 'Turn understanding into a simple personal strategy.',  tags: ['Plan','Structure'],             status: 'complete',  glow: '#22c55e', bg: 'rgba(34,197,94,0.1)',    border: 'rgba(34,197,94,0.22)'   },
    { num: 8,  emoji: '🧠', title: 'Execute Without Emotion',     sub: 'Master discipline. Follow your plan.',                 tags: ['Discipline','Execution','Mindset'], status: 'progress', pct: 67, glow: '#8b5cf6', bg: 'rgba(139,92,246,0.13)', border: 'rgba(139,92,246,0.35)' },
    { num: 9,  emoji: '💰', title: 'Manage Your Profits',         sub: 'Protect what you earn. Grow what you keep.',           tags: ['Profits','Capital'],            status: 'available', glow: '#f59e0b', bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.22)'  },
    { num: 10, emoji: '🛡️', title: 'Avoid Scams & Bad Projects', sub: 'Spot red flags before they cost you money.',           tags: ['Safety','Research'],            status: 'available', glow: '#ef4444', bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.22)'   },
    { num: 11, emoji: '🌅', title: 'Think Long-Term',             sub: 'Build wealth with patience, not pressure.',            tags: ['Wealth','Patience'],            status: 'locked',    glow: '#3b82f6', bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.18)'  },
    { num: 12, emoji: '💎', title: 'Build Generational Wealth',   sub: 'Create something that outlives you.',                  tags: ['Legacy','Family'],             status: 'locked',    glow: '#c084fc', bg: 'rgba(192,132,252,0.1)', border: 'rgba(192,132,252,0.22)' },
];

const TAG_COLORS = { Plan:'#22c55e',Structure:'#22c55e',Discipline:'#a78bfa',Execution:'#a78bfa',Mindset:'#a78bfa',Profits:'#f59e0b',Capital:'#f59e0b',Safety:'#f87171',Research:'#94a3b8',Wealth:'#60a5fa',Patience:'#60a5fa',Legacy:'#c084fc',Family:'#c084fc' };

function LearnTag({ label }) {
    const color = TAG_COLORS[label] || '#94a3b8';
    return <span style={{ fontSize: '0.57rem', fontWeight: 600, padding: '0.18rem 0.55rem', borderRadius: 999, background: `${color}16`, border: `1px solid ${color}38`, color, whiteSpace: 'nowrap' }}>{label}</span>;
}

function LearnStatusBadge({ lesson }) {
    if (lesson.status === 'complete')  return <span style={{ display:'inline-flex',alignItems:'center',gap:'0.25rem',fontSize:'0.65rem',fontWeight:600,color:'#22c55e',background:'rgba(34,197,94,0.1)',border:'1px solid rgba(34,197,94,0.28)',padding:'0.22rem 0.65rem',borderRadius:999,whiteSpace:'nowrap' }}><CheckCircle2 size={11}/> Completed</span>;
    if (lesson.status === 'progress')  return <span style={{ display:'inline-flex',alignItems:'center',gap:'0.25rem',fontSize:'0.65rem',fontWeight:600,color:'#a78bfa',background:'rgba(139,92,246,0.1)',border:'1px solid rgba(139,92,246,0.3)',padding:'0.22rem 0.65rem',borderRadius:999,whiteSpace:'nowrap' }}><Play size={10}/> {lesson.pct}%</span>;
    if (lesson.status === 'available') return <span style={{ display:'inline-flex',alignItems:'center',gap:'0.25rem',fontSize:'0.65rem',fontWeight:600,color:'#60a5fa',background:'rgba(59,130,246,0.08)',border:'1px solid rgba(59,130,246,0.25)',padding:'0.22rem 0.65rem',borderRadius:999,whiteSpace:'nowrap' }}><Circle size={10}/> Available</span>;
    return <span style={{ display:'inline-flex',alignItems:'center',gap:'0.25rem',fontSize:'0.65rem',fontWeight:600,color:'rgba(255,255,255,0.28)',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.1)',padding:'0.22rem 0.65rem',borderRadius:999,whiteSpace:'nowrap' }}><Lock size={10}/> Locked</span>;
}

function ProLessonCard({ lesson, index, onOpen }) {
    const [hov, setHov] = useState(false);
    const locked = lesson.status === 'locked';
    const inProg = lesson.status === 'progress';
    const done   = lesson.status === 'complete';
    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.065, duration: 0.32 }}
            onHoverStart={() => !locked && setHov(true)} onHoverEnd={() => setHov(false)}
            onClick={() => !locked && onOpen && onOpen(lesson.num)}
            style={{ borderRadius: '1rem', background: inProg ? 'linear-gradient(135deg,#12082a,#0c0118)' : done ? 'linear-gradient(135deg,#071a0f,#0c0115)' : '#0f0d1e', border: `1px solid ${inProg ? 'rgba(139,92,246,0.42)' : done ? 'rgba(34,197,94,0.22)' : 'rgba(255,255,255,0.07)'}`, overflow: 'hidden', position: 'relative', opacity: locked ? 0.5 : 1, cursor: locked ? 'not-allowed' : 'pointer', boxShadow: hov ? `0 8px 32px ${lesson.glow}30` : '0 2px 10px rgba(0,0,0,0.45)', transform: hov ? 'translateY(-2px)' : 'translateY(0)', transition: 'all 0.18s ease' }}>
            {(inProg || done) && <div style={{ position:'absolute',top:-30,right:-30,width:120,height:120,background:`radial-gradient(circle, ${lesson.glow}22, transparent 70%)`,pointerEvents:'none' }}/>}
            <div style={{ display:'flex',alignItems:'center',gap:'0.85rem',padding:'0.95rem 1.1rem',position:'relative',zIndex:1 }}>
                <div style={{ width:70,height:70,borderRadius:'0.875rem',flexShrink:0,background:locked?'rgba(255,255,255,0.04)':lesson.bg,border:`1px solid ${locked?'rgba(255,255,255,0.08)':lesson.border}`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.9rem',boxShadow:locked?'none':`0 0 22px ${lesson.glow}2a`,position:'relative',overflow:'hidden' }}>
                    <div style={{ position:'absolute',inset:0,background:`radial-gradient(circle at 40% 40%, ${lesson.glow}25, transparent 70%)` }}/>
                    <span style={{ position:'relative',zIndex:1 }}>{locked ? '🔒' : lesson.emoji}</span>
                </div>
                <div style={{ flex:1,minWidth:0 }}>
                    <div style={{ display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:'0.6rem',marginBottom:'0.25rem' }}>
                        <div style={{ minWidth:0 }}>
                            <div style={{ display:'flex',alignItems:'baseline',gap:'0.38rem' }}>
                                <span style={{ fontSize:'0.6rem',color:'rgba(255,255,255,0.2)',fontWeight:700,flexShrink:0 }}>#{lesson.num}</span>
                                <span style={{ fontSize:'0.88rem',fontWeight:700,color:locked?'rgba(255,255,255,0.32)':'white',lineHeight:1.25 }}>{lesson.title}</span>
                            </div>
                        </div>
                        <LearnStatusBadge lesson={lesson}/>
                    </div>
                    <p style={{ fontSize:'0.71rem',color:'rgba(255,255,255,0.4)',lineHeight:1.5,margin:'0 0 0.45rem' }}>{lesson.sub}</p>
                    <div style={{ display:'flex',flexWrap:'wrap',gap:'0.28rem' }}>
                        {lesson.tags.map(t => <LearnTag key={t} label={t}/>)}
                    </div>
                </div>
                {!locked && <ChevronRight size={14} color="rgba(255,255,255,0.18)" style={{ flexShrink:0 }}/>}
            </div>
            {inProg && (
                <div style={{ height:3,background:'rgba(255,255,255,0.05)' }}>
                    <motion.div initial={{ width:0 }} animate={{ width:`${lesson.pct}%` }} transition={{ duration:1.3,ease:'easeOut',delay:0.5 }}
                        style={{ height:'100%',background:'linear-gradient(90deg,#5b21b6,#a78bfa)',boxShadow:'0 0 8px rgba(139,92,246,0.65)' }}/>
                </div>
            )}
        </motion.div>
    );
}

const SMART_CARDS = [
    { emoji: '🧠', label: 'Understand First',    sub: 'Learn the market before you act in the market.', color: '#22c55e', borderCol: 'rgba(34,197,94,0.22)'  },
    { emoji: '🧭', label: 'Move With Structure', sub: 'Use lessons to guide decisions, not emotion.',   color: '#3b82f6', borderCol: 'rgba(59,130,246,0.22)'  },
    { emoji: '🏆', label: 'Build Long-Term',     sub: 'Small disciplined steps become real confidence.', color: '#f59e0b', borderCol: 'rgba(245,158,11,0.22)' },
];

export default function ProDashboard() {
    const queryClient = useQueryClient();
    const location = useLocation();
    const activeTab = HASH_TO_TAB[location.hash] || 'dashboard';
    const [showVolatilityMode, setShowVolatilityMode] = useState(false);
    const [showOnboarding, setShowOnboarding] = useState(false);
    const [showProWalkthrough, setShowProWalkthrough] = useState(false);
    const [showProOnboarding, setShowProOnboarding] = useState(false);
    const [showLearnHubOnboarding, setShowLearnHubOnboarding] = useState(false);
    const [openLesson, setOpenLesson] = useState(null);

    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try { return await base44.auth.me(); } catch { return null; }
        }
    });

    const { data: progress } = useQuery({
        queryKey: ['userProgress', user?.email],
        queryFn: async () => {
            const results = await base44.entities.UserProgress.filter({ user_email: user.email });
            return results[0] || null;
        },
        enabled: !!user
    });

    const { data: learningProfile } = useQuery({
        queryKey: ['learningProfile', user?.email],
        queryFn: async () => {
            const results = await base44.entities.UserLearningProfile.filter({ user_email: user.email });
            if (results.length === 0) {
                return await base44.entities.UserLearningProfile.create({
                    user_email: user.email,
                    interests: [],
                    struggles: [],
                    completed_modules: [],
                    time_spent_per_topic: {}
                });
            }
            return results[0];
        },
        enabled: !!user
    });

    useEffect(() => {
        if (user && progress === null) {
            base44.entities.UserProgress.create({
                user_email: user.email,
                onboarding_completed: false
            }).then(() => queryClient.invalidateQueries({ queryKey: ['userProgress'] }));
        } else if (user && progress && !progress.onboarding_completed) {
            const hasWalkthrough = localStorage.getItem('untangled_pro_onboarding_seen');
            if (!hasWalkthrough) {
                setShowProWalkthrough(true);
            } else {
                const hasSeenProOnboarding = localStorage.getItem('pro_onboarding_seen');
                if (!hasSeenProOnboarding) {
                    setShowProOnboarding(true);
                } else {
                    setShowOnboarding(true);
                }
            }
        } else if (user && progress && progress.onboarding_completed && !progress.learnhub_onboarding_seen) {
            setShowLearnHubOnboarding(true);
        }
    }, [user, progress, queryClient]);

    const pillars = [
        { number: 1, title: 'Personal Positioning',  page: 'ProPillar1', key: 'pillar_1_completed' },
        { number: 2, title: 'Strategic Movement',     page: 'ProPillar2', key: 'pillar_2_completed' },
        { number: 3, title: 'Tactical Navigation',    page: 'ProPillar3', key: 'pillar_3_completed' },
        { number: 4, title: 'Personal Architecture',  page: 'ProPillar4', key: 'pillar_4_completed' },
        { number: 5, title: 'Wealth Continuity',      page: 'ProPillar5', key: 'pillar_5_completed' }
    ];

    const completedCount = pillars.filter(p => progress?.[p.key]).length;
    // Shared progress calculation (Fix 2)
    const TOTAL_LESSONS = 12;
    const completedLessons = completedCount * 2;
    const progressPercent = TOTAL_LESSONS > 0 ? Math.round((completedLessons / TOTAL_LESSONS) * 100) : 0;

    const [marketDataForAlerts, setMarketDataForAlerts] = useState(null);
    const { data: alertSettings } = useQuery({
        queryKey: ['smartAlertSettings', user?.email],
        queryFn: async () => {
            const results = await base44.entities.SmartAlertSettings.filter({ user_email: user.email });
            return results[0] || null;
        },
        enabled: !!user
    });

    useEffect(() => {
        if (!marketDataForAlerts) {
            setMarketDataForAlerts({
                currentWave: 2,
                trueCount: 2,
                confirmationScore: '2 of 6',
                structuralStatus: 'Corrective',
                emotionalRisk: 'High (Shake-out Phase)',
                volatilityLevel: 'normal',
            });
        }
    }, []);

    useSmartAlerts({ userEmail: user?.email, marketData: marketDataForAlerts, settings: alertSettings });

    const { data: profitPlans = [] } = useQuery({
        queryKey: ['profitPlans', user?.email],
        queryFn: () => base44.entities.ProfitPlan.filter({ user_email: user.email }, '-created_date'),
        enabled: !!user
    });
    useAssetAlerts({ userEmail: user?.email, plans: profitPlans, marketData: marketDataForAlerts, settings: alertSettings });

    const fundamentalsModules = [
        {
            id: 'crypto',
            title: 'Crypto Fundamentals',
            description: 'Master cryptocurrency basics and terminology',
            page: 'CryptoFundamentals',
            completed: learningProfile?.completed_modules?.includes('crypto_fundamentals'),
            locked: false
        },
        {
            id: 'stocks',
            title: 'Stock Market Fundamentals',
            description: 'Learn how stocks work and key investing concepts',
            page: 'StocksFundamentals',
            completed: learningProfile?.completed_modules?.includes('stocks_fundamentals'),
            locked: !learningProfile?.completed_modules?.includes('crypto_fundamentals')
        },
        {
            id: 'realestate',
            title: 'Real Estate Fundamentals',
            description: 'Understand property investing and wealth building',
            page: 'RealEstateFundamentals',
            completed: learningProfile?.completed_modules?.includes('realestate_fundamentals'),
            locked: !learningProfile?.completed_modules?.includes('stocks_fundamentals')
        }
    ];

    return (
        <>
            {openLesson && <LessonModal lessonNum={openLesson} onClose={() => setOpenLesson(null)} />}
            <AnimatePresence>
                {showProWalkthrough && (
                    <ProWalkthrough onComplete={() => { setShowProWalkthrough(false); queryClient.invalidateQueries({ queryKey: ['userProgress'] }); }} />
                )}
                {showProOnboarding && !showProWalkthrough && (
                    <ProOnboarding user={user} onComplete={() => { localStorage.setItem('pro_onboarding_seen', 'true'); setShowProOnboarding(false); setShowOnboarding(true); }} />
                )}
                {showOnboarding && !showProOnboarding && (
                    <OnboardingFlow onComplete={() => { setShowOnboarding(false); queryClient.invalidateQueries({ queryKey: ['userProgress'] }); }} />
                )}
                {showLearnHubOnboarding && !showProOnboarding && !showOnboarding && (
                    <LearnHubOnboarding onDismiss={() => { setShowLearnHubOnboarding(false); queryClient.invalidateQueries({ queryKey: ['userProgress'] }); }} />
                )}
                {showVolatilityMode && (
                    <VolatilityMode onClose={() => setShowVolatilityMode(false)} />
                )}
            </AnimatePresence>

            <div className="min-h-screen bg-cosmic-navy">


                {/* Tab content */}
                <div className="max-w-5xl mx-auto px-6 py-6">
                    <div>

                        {/* ── TAB 1: HOME ── */}
                        {activeTab === 'dashboard' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                <MarketOrientation onEnterVolatilityMode={() => setShowVolatilityMode(true)} />
                                {/* Tools Feature Card */}
                                <div
                                    onClick={() => window.location.href = '/Tools'}
                                    style={{ background: '#111020', border: '1px solid rgba(139,92,246,0.22)', borderRadius: '1rem', padding: '1.25rem 1.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1.1rem', transition: 'border-color 0.18s, box-shadow 0.18s' }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(139,92,246,0.5)'; e.currentTarget.style.boxShadow = '0 0 24px rgba(139,92,246,0.14)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(139,92,246,0.22)'; e.currentTarget.style.boxShadow = 'none'; }}
                                >
                                    <div style={{ fontSize: '1.75rem', flexShrink: 0 }}>🛠️</div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'rgba(255,255,255,0.88)', marginBottom: '0.2rem' }}>Decision Support Tools</div>
                                        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.42)', lineHeight: 1.55 }}>Use calculators and clarity checks before making any financial decision.</div>
                                    </div>
                                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#a78bfa', flexShrink: 0 }}>Open →</div>
                                </div>
                                <StructuralIntelligenceFeed />
                                <LiveMarketTracker />
                                <BuyZoneTracker />
                                <CryptoNewsFilter />
                            </div>
                        )}

                        {/* ── TAB: WATCHLIST ── */}
                        {activeTab === 'watchlist' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                <PersonalWatchlist />
                                <LiveMarketTracker />
                            </div>
                        )}

                        {/* ── TAB: ASK ── */}
                        {activeTab === 'ask' && (
                            <div style={{ background: 'rgba(10,10,20,0.55)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '1rem', padding: '1.25rem', minHeight: 500 }}>
                                <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', color: '#a855f7', marginBottom: '0.5rem' }}>ASK UNTANGLED</div>
                                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)', marginBottom: '1rem' }}>Your patient crypto guide. No jargon. No hype.</div>
                                <AskUntangled />
                            </div>
                        )}

                        {/* ── TAB 2: LEARN ── */}
                        {activeTab === 'learn' && (
                            <div style={{
                                position: 'relative',
                                margin: '-24px -24px',
                                padding: '24px 24px 40px',
                            }}>
                                {/* Mountain background image */}
                                <div style={{
                                    position: 'fixed',
                                    inset: 0,
                                    backgroundImage: 'url(https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80)',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    zIndex: 0,
                                    pointerEvents: 'none',
                                }} />
                                <div style={{ position: 'fixed', inset: 0, background: 'rgba(55,10,130,0.45)', mixBlendMode: 'color', zIndex: 0, pointerEvents: 'none' }} />
                                <div style={{ position: 'fixed', inset: 0, background: 'rgba(4,5,30,0.72)', mixBlendMode: 'multiply', zIndex: 0, pointerEvents: 'none' }} />
                                <div style={{ position: 'fixed', inset: 0, background: 'rgba(2,2,15,0.52)', mixBlendMode: 'multiply', zIndex: 0, pointerEvents: 'none' }} />
                                <div style={{ position: 'relative', zIndex: 1 }}>
                                    <LearnTab onOpenLesson={setOpenLesson} />
                                </div>
                            </div>
                        )}

                        {/* ── TAB 3: ACT ── */}
                        {activeTab === 'execute' && (
                            <div style={{
                                position: 'relative',
                                margin: '-24px -24px',
                                padding: '24px 24px 40px',
                            }}>
                                <div style={{
                                    position: 'fixed',
                                    inset: 0,
                                    backgroundImage: 'url(https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80)',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    zIndex: 0,
                                    pointerEvents: 'none',
                                }} />
                                <div style={{ position: 'fixed', inset: 0, background: 'rgba(55,10,130,0.45)', mixBlendMode: 'color', zIndex: 0, pointerEvents: 'none' }} />
                                <div style={{ position: 'fixed', inset: 0, background: 'rgba(4,5,30,0.72)', mixBlendMode: 'multiply', zIndex: 0, pointerEvents: 'none' }} />
                                <div style={{ position: 'fixed', inset: 0, background: 'rgba(2,2,15,0.52)', mixBlendMode: 'multiply', zIndex: 0, pointerEvents: 'none' }} />
                                <div style={{ position: 'relative', zIndex: 1 }}>
                                    <TodayActionPlan />
                                    <ActPage
                                        marketData={marketDataForAlerts}
                                        profitPlans={profitPlans}
                                    />
                                </div>
                            </div>
                        )}

                        {/* ── TAB 4: REVIEW ── */}
                        {activeTab === 'review' && (
                            <div style={{
                                position: 'relative',
                                margin: '-24px -24px',
                                padding: '24px 24px 40px',
                            }}>
                                <div style={{
                                    position: 'fixed',
                                    inset: 0,
                                    backgroundImage: 'url(https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80)',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    zIndex: 0,
                                    pointerEvents: 'none',
                                }} />
                                <div style={{ position: 'fixed', inset: 0, background: 'rgba(55,10,130,0.45)', mixBlendMode: 'color', zIndex: 0, pointerEvents: 'none' }} />
                                <div style={{ position: 'fixed', inset: 0, background: 'rgba(4,5,30,0.72)', mixBlendMode: 'multiply', zIndex: 0, pointerEvents: 'none' }} />
                                <div style={{ position: 'fixed', inset: 0, background: 'rgba(2,2,15,0.52)', mixBlendMode: 'multiply', zIndex: 0, pointerEvents: 'none' }} />
                                <div style={{ position: 'relative', zIndex: 1 }}>
                                    <ReviewTab onOpenLesson={setOpenLesson} />
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </>
    );
}