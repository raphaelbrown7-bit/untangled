import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import ProGate from '@/components/ProGate';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronDown, Brain, Flame, Shield, Clock, PenLine, BookOpen, Target, Zap, Heart, LayoutGrid, RefreshCw } from 'lucide-react';
import CompactWaveChart from '@/components/CompactWaveChart';
import ProfitReview from './ProfitReview';
import LessonModal from '@/components/modals/LessonModal';

// ── Mountain Banner Background ──────────────────────────────────────────────
function MountainBanner({ user }) {
    const name = user?.full_name?.split(' ')[0] || 'Friend';
    return (
        <div style={{
            position: 'relative',
            borderRadius: '1rem',
            overflow: 'hidden',
            minHeight: 200,
            background: 'rgba(10,10,20,0.55)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            border: '1px solid rgba(124,58,237,0.3)',
            marginBottom: '1rem',
        }}>
            {/* Content overlay */}
            <div style={{ position:'relative', zIndex:3, padding:'1.25rem 1.25rem 1rem', display:'flex', alignItems:'stretch', justifyContent:'space-between', minHeight:200 }}>
                {/* LEFT */}
                <div style={{ display:'flex', flexDirection:'column', justifyContent:'space-between', flex:1 }}>
                    {/* Top text */}
                    <div>
                        <h1 style={{ margin:0, fontSize:'1.5rem', fontWeight:700, color:'white', lineHeight:1.2, marginBottom:'0.3rem' }}>
                            Review & Reflect 👋
                        </h1>
                        <p style={{ margin:0, fontSize:'0.8rem', color:'rgba(255,255,255,0.4)' }}>Your progress: 67% (8 of 12)</p>
                    </div>
                </div>

                {/* RIGHT — compact badge */}
                <div style={{ display:'flex', alignItems:'center', marginLeft:'1rem', flexShrink:0 }}>
                    <div style={{ width:60, height:60, position:'relative', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                        <svg width={60} height={60} viewBox="0 0 60 60" style={{ position:'absolute' }}>
                            <circle cx={30} cy={30} r={24} fill="none" stroke="rgba(168,85,247,0.25)" strokeWidth={4} />
                            <circle cx={30} cy={30} r={20} fill="none" stroke="rgba(168,85,247,0.5)" strokeWidth={2} strokeLinecap="round" />
                        </svg>
                        <Brain size={28} color="rgba(168,85,247,0.75)" strokeWidth={1.5} />
                    </div>
                </div>
            </div>
        </div>
    );
}

// ── Score Card ───────────────────────────────────────────────────────────────
function ScoreCard({ icon: Icon, label, value, rating, color, barColor }) {
    return (
        <div style={{ background:'rgba(10,10,20,0.55)', backdropFilter:'blur(6px)', WebkitBackdropFilter:'blur(6px)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:'1rem', padding:'1rem', display:'flex', flexDirection:'column', gap:'0.5rem' }}>
            <Icon size={20} color={color} strokeWidth={1.5}/>
            <div style={{ fontSize:'0.7rem', color:'rgba(255,255,255,0.38)', letterSpacing:'0.04em' }}>{label}</div>
            <div style={{ fontSize:'1.8rem', fontWeight:900, color, lineHeight:1 }}>{value}</div>
            <div style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.4)' }}>{rating}</div>
            <div style={{ width:'100%', height:4, background:'rgba(255,255,255,0.08)', borderRadius:999, overflow:'hidden' }}>
                <div style={{ width:value, height:'100%', background:barColor, borderRadius:999 }}/>
            </div>
        </div>
    );
}

// ── Category Row ─────────────────────────────────────────────────────────────
function CategoryRow({ icon: Icon, iconColor, name, desc, rating, ratingColor, pct, isLast, href }) {
    return (
        <Link to={href || '#'} style={{ textDecoration: 'none' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'1rem', padding:'1rem 0', borderBottom: isLast ? 'none' : '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}>
            <Icon size={20} color={iconColor} strokeWidth={1.5} style={{ flexShrink:0 }}/>
            <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:'0.88rem', fontWeight:600, color:'white', marginBottom:'0.15rem' }}>{name}</div>
                <div style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.38)' }}>{desc}</div>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', flexShrink:0 }}>
                <span style={{ fontSize:'0.8rem', fontWeight:500, color:ratingColor }}>{rating}</span>
                <span style={{ fontSize:'0.9rem', fontWeight:700, color:ratingColor }}>{pct}</span>
                <ChevronRight size={14} color="rgba(255,255,255,0.25)"/>
            </div>
        </div>
        </Link>
    );
}

// ── Star Rating ──────────────────────────────────────────────────────────────
function Stars({ rating }) {
    return (
        <div style={{ display:'flex', gap:2 }}>
            {[1,2,3,4,5].map(i => {
                const filled = rating >= i;
                const half   = !filled && rating >= i - 0.5;
                return (
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24">
                        <defs>
                            <linearGradient id={`star-${i}-${rating}`}>
                                <stop offset={half ? '50%' : filled ? '100%' : '0%'} stopColor="#f59e0b"/>
                                <stop offset={half ? '50%' : '100%'} stopColor={half ? 'rgba(255,255,255,0.15)' : filled ? '#f59e0b' : 'rgba(255,255,255,0.15)'}/>
                            </linearGradient>
                        </defs>
                        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
                            fill={`url(#star-${i}-${rating})`} stroke="none"/>
                    </svg>
                );
            })}
        </div>
    );
}

// ── Lesson Thumbnail ─────────────────────────────────────────────────────────
function LessonThumb({ type }) {
    const icons = {
        waves:    <><path d="M2 12 Q6 6 10 12 Q14 6 18 12 Q20 9 22 12" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round"/><circle cx="12" cy="7" r="3" fill="none" stroke="rgba(168,85,247,0.5)" strokeWidth="1.5"/></>,
        emotion:  <><ellipse cx="12" cy="10" rx="7" ry="5" fill="none" stroke="#a855f7" strokeWidth="1.8"/><path d="M8 15 Q10 20 12 15 Q14 20 16 15" fill="none" stroke="#a855f7" strokeWidth="1.8" strokeLinecap="round"/><circle cx="12" cy="10" r="2" fill="rgba(168,85,247,0.6)"/></>,
        risk:     <><path d="M12 3 L20 7 L20 13 C20 17 16 20 12 21 C8 20 4 17 4 13 L4 7 Z" fill="none" stroke="#a855f7" strokeWidth="1.8"/><path d="M9 12 L11 14 L15 10" stroke="#a855f7" strokeWidth="2" strokeLinecap="round"/></>,
        position: <><path d="M12 3 L20 7 L20 13 C20 17 16 20 12 21 C8 20 4 17 4 13 L4 7 Z" fill="none" stroke="#a855f7" strokeWidth="1.8"/><path d="M12 8 L12 16 M9 11 L12 8 L15 11" stroke="#a855f7" strokeWidth="2" strokeLinecap="round"/></>,
    };
    return (
        <div style={{ width:58, height:58, borderRadius:'0.625rem', background:'rgba(88,28,220,0.22)', border:'1px solid rgba(168,85,247,0.2)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <svg width="32" height="32" viewBox="0 0 24 24" style={{ filter:'drop-shadow(0 0 6px rgba(168,85,247,0.5))' }}>
                {icons[type]}
            </svg>
        </div>
    );
}

// ── Lesson Review Row ─────────────────────────────────────────────────────────
function LessonRow({ thumb, title, desc, stars, date, score, scoreLabel, scoreLabelColor, isLast, lessonNum, onOpen }) {
    return (
        <div onClick={() => onOpen && lessonNum && onOpen(lessonNum)} style={{ display:'flex', alignItems:'center', gap:'1rem', padding:'1rem 0', borderBottom: isLast ? 'none' : '1px solid rgba(255,255,255,0.05)', cursor: lessonNum ? 'pointer' : 'default' }}>
            <LessonThumb type={thumb}/>
            <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:'0.88rem', fontWeight:600, color:'white', marginBottom:'0.15rem' }}>{title}</div>
                <div style={{ fontSize:'0.74rem', color:'rgba(255,255,255,0.38)', marginBottom:'0.35rem' }}>{desc}</div>
                <Stars rating={stars}/>
            </div>
            <div style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.35)', flexShrink:0, textAlign:'right', marginRight:'0.5rem' }}>{date}</div>
            <div style={{ textAlign:'right', flexShrink:0 }}>
                <div style={{ fontSize:'1.5rem', fontWeight:800, color:'white', lineHeight:1 }}>{score}</div>
                <div style={{ fontSize:'0.72rem', color:scoreLabelColor, fontWeight:500 }}>{scoreLabel}</div>
            </div>
        </div>
    );
}

// ── Reflection Row ────────────────────────────────────────────────────────────
function ReflectionRow({ icon: Icon, iconColor, question, answer, answerColor, isLast }) {
    return (
        <div style={{ display:'flex', alignItems:'center', gap:'0.875rem', padding:'0.875rem 0', borderBottom: isLast ? 'none' : '1px solid rgba(255,255,255,0.05)' }}>
            <Icon size={18} color={iconColor} strokeWidth={1.5} style={{ flexShrink:0 }}/>
            <div style={{ flex:1, fontSize:'0.83rem', color:'rgba(255,255,255,0.75)' }}>{question}</div>
            <div style={{ display:'flex', alignItems:'center', gap:'0.3rem', flexShrink:0, background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:'0.5rem', padding:'0.3rem 0.6rem' }}>
                <span style={{ fontSize:'0.8rem', fontWeight:600, color:answerColor }}>{answer}</span>
                <ChevronDown size={13} color="rgba(255,255,255,0.3)"/>
            </div>
        </div>
    );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function ReviewTab({ onOpenLesson } = {}) {
    const { data: user } = useQuery({ queryKey:['user'], queryFn:() => base44.auth.me() });
    const [_openLesson, _setOpenLesson] = useState(null);
    const openLesson = _openLesson;
    const setOpenLesson = (num) => { _setOpenLesson(num); if (onOpenLesson) onOpenLesson(num); };

    const scoreCards = [
        { icon: BookOpen, label:'Knowledge Score',  value:'78%', rating:'Strong',    color:'#a855f7', barColor:'linear-gradient(90deg,#7c3aed,#a855f7)' },
        { icon: Target,   label:'Discipline Score', value:'72%', rating:'Good',      color:'#4ade80', barColor:'linear-gradient(90deg,#16a34a,#4ade80)' },
        { icon: Zap,      label:'Execution Score',  value:'65%', rating:'Improving', color:'#60a5fa', barColor:'linear-gradient(90deg,#2563eb,#60a5fa)' },
        { icon: Heart,    label:'Emotional Control',value:'70%', rating:'Stable',    color:'#fbbf24', barColor:'linear-gradient(90deg,#d97706,#fbbf24)' },
    ];

    const categories = [
        { icon: LayoutGrid, iconColor:'#4ade80', name:'Mindset & Discipline',   desc:'Stay consistent. Master your emotions.',      rating:'Good',     ratingColor:'#4ade80', pct:'72%', href:'/ProDashboard#learn' },
        { icon: Target,     iconColor:'#a855f7', name:'Strategy & Knowledge',   desc:'Understand the market. Build your edge.',     rating:'Strong',   ratingColor:'#a855f7', pct:'78%', href:'/ProDashboard#learn' },
        { icon: Zap,        iconColor:'#60a5fa', name:'Execution & Actions',    desc:'Follow your plan. Execute with clarity.',     rating:'Improving', ratingColor:'#60a5fa', pct:'65%', href:'/ProDashboard#execute' },
        { icon: Shield,     iconColor:'#fbbf24', name:'Risk & Protection',      desc:'Protect capital. Survive to grow.',           rating:'Good',     ratingColor:'#4ade80', pct:'70%', href:'/ProDashboard#execute' },
        { icon: RefreshCw,  iconColor:'#a855f7', name:'Patience & Long-Term',   desc:'Think long-term. Avoid short-term traps.',    rating:'Strong',   ratingColor:'#a855f7', pct:'80%', href:'/ProDashboard#learn' },
    ];

    const lessons = [
        { thumb:'waves',    title:'Market Cycles & Waves',  desc:'Understanding the rhythm of the market.',      stars:4.5, date:'Feb 2, 2025',  score:'8.5', scoreLabel:'Great',     scoreLabelColor:'#4ade80', lessonNum:8  },
        { thumb:'emotion',  title:'Emotional Mastery',      desc:'Control emotions. Protect your decisions.',    stars:4.5, date:'Feb 1, 2025',  score:'9.0', scoreLabel:'Excellent', scoreLabelColor:'#4ade80', lessonNum:9  },
        { thumb:'risk',     title:'Risk Management',        desc:'Protect capital. Survive to thrive.',          stars:4.5, date:'Jan 30, 2025', score:'8.0', scoreLabel:'Great',     scoreLabelColor:'#4ade80', lessonNum:10 },
        { thumb:'position', title:'Smart Positioning',      desc:'Position with structure, not emotion.',        stars:5.0, date:'Jan 28, 2025', score:'8.5', scoreLabel:'Great',     scoreLabelColor:'#4ade80', lessonNum:7  },
    ];

    const reflections = [
        { icon: Flame,   iconColor:'#a855f7', question:"Did you follow my plan this week?",       answer:'Mostly',     answerColor:'#4ade80' },
        { icon: Shield,  iconColor:'#a855f7', question:"Did I let emotions influence decisions?",  answer:'Sometimes',  answerColor:'#fbbf24' },
        { icon: Clock,   iconColor:'#a855f7', question:"What did I learn this week?",              answer:'3 Lessons',  answerColor:'#a855f7' },
        { icon: PenLine, iconColor:'#a855f7', question:"What will I improve next week?",           answer:'Discipline', answerColor:'#a855f7' },
    ];

    const cardStyle = {
        background: 'rgba(10,10,20,0.55)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '1.25rem',
        padding: '1.25rem',
    };

    return (
        <ProGate feature="The Review section">
        <div style={{ fontFamily:'Inter, ui-sans-serif, system-ui, sans-serif', color:'white', paddingBottom:'2rem' }}>

            {/* Lesson modal */}
            {openLesson && <LessonModal lessonNum={openLesson} onClose={() => setOpenLesson(null)} />}

            {/* SECTION 1 — Banner */}
            <MountainBanner user={user}/>

            {/* SECTION 2 — Score Cards (Compact) */}
            <div style={{ marginBottom:'1rem' }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'0.5rem' }}>
                    <div style={{ fontSize:'1rem', fontWeight:700, color:'white' }}>Progress Scores</div>
                    <CompactWaveChart height={35} width={70} />
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'0.6rem' }}>
                    {scoreCards.map(c => <ScoreCard key={c.label} {...c}/>)}
                </div>
            </div>

            {/* SECTION 3 — Review Categories (Compact) */}
            <div style={{ ...cardStyle, marginBottom:'1rem' }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'0.5rem' }}>
                    <h2 style={{ margin:0, fontSize:'0.95rem', fontWeight:700, color:'white' }}>Key Areas</h2>
                    <CompactWaveChart height={35} width={70} />
                </div>
                <p style={{ margin:'0 0 0.5rem', fontSize:'0.75rem', color:'rgba(255,255,255,0.35)' }}>Track your growth.</p>
                {categories.slice(0, 3).map((c, i) => <CategoryRow key={c.name} {...c} isLast={i === 2}/>)}
            </div>

            {/* SECTION 4 — Recent Lessons (Compact) */}
            <div style={{ ...cardStyle, marginBottom:'1rem' }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'0.5rem' }}>
                    <h2 style={{ margin:0, fontSize:'0.95rem', fontWeight:700, color:'white' }}>Recent Lessons</h2>
                    <CompactWaveChart height={35} width={70} />
                </div>
                <p style={{ margin:'0 0 0.5rem', fontSize:'0.75rem', color:'rgba(255,255,255,0.35)' }}>Latest completions.</p>
                {lessons.slice(0, 3).map((l, i) => <LessonRow key={l.title} {...l} isLast={i === 2} onOpen={setOpenLesson}/>)}
            </div>

            {/* ── NEXT: BACK TO LEARNING ──────────────────────────────────────── */}
            <Link to="/ProDashboard#learn" style={{ textDecoration:'none' }}>
                <div style={{...cardStyle, marginBottom:'1rem', display:'flex', alignItems:'center', justifyContent:'space-between', cursor:'pointer' }}>
                    <motion.div whileHover={{ x:1 }} style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                        <div>
                            <h3 style={{ margin:'0 0 2px', fontSize:'0.9rem', fontWeight:700, color:'white' }}>Continue Learning</h3>
                            <p style={{ margin:0, fontSize:'0.75rem', color:'rgba(255,255,255,0.35)' }}>Next lesson ahead.</p>
                        </div>
                        <span style={{ fontSize:16, flexShrink:0 }}>📚</span>
                    </motion.div>
                </div>
            </Link>

            {/* SECTION 5 — Reflection (Single col, compact) */}
            <div style={{...cardStyle}}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'0.5rem' }}>
                    <h2 style={{ margin:0, fontSize:'0.95rem', fontWeight:700, color:'white' }}>Weekly Reflection</h2>
                    <CompactWaveChart height={35} width={70} />
                </div>
                <p style={{ margin:'0 0 0.5rem', fontSize:'0.75rem', color:'rgba(255,255,255,0.35)' }}>Quick check-in.</p>
                {reflections.slice(0, 3).map((r, i) => <ReflectionRow key={r.question} {...r} isLast={i === 2}/>)}
            </div>
        </div>
        </ProGate>
    );
}