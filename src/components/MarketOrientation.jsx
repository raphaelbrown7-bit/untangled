import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Activity, CheckCircle, Circle, AlertCircle,
    ChevronDown, ChevronUp, Shield, ChevronRight, Info
} from 'lucide-react';
import MarketActionPanel from './MarketActionPanel';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import WaveResourceLibrary from './wave/WaveResourceLibrary';
import ProGate from '@/components/ProGate';

const WAVE_CONFIG = {
    1: { name:'Wave 1', phase:'Accumulation',        emotion:'Skepticism & Doubt',       description:'Initial recovery from bottom. Most people still bearish.',               feeling:"You should feel uncertain. That's normal—few believe the turn yet.",             color:'text-blue-400',   hex:'#60a5fa' },
    2: { name:'Wave 2', phase:'Building Momentum',   emotion:'Fear & Second-Guessing',   description:'Momentum is building beneath the surface. Institutions position early while most people still question the move.', feeling:"You should feel uncomfortable. This is designed to shake you out.",             color:'text-purple-400', hex:'#a855f7' },
    3: { name:'Wave 3', phase:'Trend Expansion',     emotion:'Optimism & FOMO',          description:'Strongest wave. Clear trend, volume expansion, broad participation.',     feeling:"You should feel confident but not euphoric. Strength is obvious.",              color:'text-green-400',  hex:'#4ade80' },
    4: { name:'Wave 4', phase:'Late Stage',          emotion:'Frustration & Impatience', description:'Sideways chop. Exhausting but not collapsing.',                           feeling:"You should feel bored. That's the point—patience is tested.",                   color:'text-yellow-400', hex:'#facc15' },
    5: { name:'Wave 5', phase:'Distribution',        emotion:'Greed & Peak Optimism',    description:'Final push. Everyone is bullish. Caution advised.',                       feeling:"You should feel tempted to overextend. This is when discipline matters most.", color:'text-orange-400', hex:'#fb923c' },
};

const WAVE_STEPS = [
    { num:1, label:'Accumulation'      },
    { num:2, label:'Building Momentum' },
    { num:3, label:'Trend Expansion'   },
    { num:4, label:'Late Stage'        },
    { num:5, label:'Distribution'      },
];

const NO_PANIC_RULES = [
    'Headlines do not change fundamentals',
    'Short-term noise is not long-term signal',
    'Your strategy was built for volatility',
    'Corrections are features, not bugs',
    'Wave position matters more than daily moves',
];

// Evaluate a cubic bezier at parameter t: returns {x, y}
function evalCubicBezier(p0, p1, p2, p3, t) {
    const mt = 1 - t;
    return {
        x: mt*mt*mt*p0.x + 3*mt*mt*t*p1.x + 3*mt*t*t*p2.x + t*t*t*p3.x,
        y: mt*mt*mt*p0.y + 3*mt*mt*t*p1.y + 3*mt*t*t*p2.y + t*t*t*p3.y,
    };
}

function WaveLineChart({ currentWave }) {
    const [pulse, setPulse] = useState(0);
    const [particles, setParticles] = useState([0.15, 0.45, 0.75]);

    useEffect(() => {
        let frame;
        let start = null;
        const animate = (ts) => {
            if (!start) start = ts;
            const elapsed = ts - start;
            const t = (elapsed % 2600) / 2600;
            setPulse(Math.sin(t * Math.PI));
            // Particles travel forward at different speeds
            setParticles([
                ((elapsed * 0.00018) % 1),
                ((elapsed * 0.00013 + 0.4) % 1),
                ((elapsed * 0.00022 + 0.7) % 1),
            ]);
            frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frame);
    }, []);

    const W = 340, H = 210;
    const padX = 28, padY = 44;

    // W1 low, W2 mid-high (upward recovery), W3 steep peak, W4 shallow correction, W5 slightly above W3
    const points = [
        { w: 1, x: padX,           y: H - padY - 10,  color: '#f97316', label: 'W1' },
        { w: 2, x: padX + 62,      y: H - padY - 62,  color: '#facc15', label: 'W2' },
        { w: 3, x: padX + 128,     y: H - padY - 155, color: '#4ade80', label: 'W3' },
        { w: 4, x: padX + 196,     y: H - padY - 78,  color: '#60a5fa', label: 'W4' },
        { w: 5, x: padX + 260,     y: H - padY - 112, color: '#c084fc', label: 'W5' },
    ];

    // Build path with asymmetric control points: steeper rise from W2→W3, smoother W4
    const buildPathCustom = (pts) => pts.reduce((acc, p, i) => {
        if (i === 0) return `M ${p.x} ${p.y}`;
        const prev = pts[i - 1];
        // W2→W3 segment: explosive steepening — cp1 stays low long, cp2 shoots up sharply
        if (prev.w === 2 && p.w === 3) {
            const cp1x = prev.x + (p.x - prev.x) * 0.82;
            const cp2x = prev.x + (p.x - prev.x) * 0.18;
            const cp1y = prev.y + (p.y - prev.y) * 0.05; // stays near W2 level long
            const cp2y = p.y;                             // snaps up sharply near W3
            return acc + ` C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${p.x} ${p.y}`;
        }
        // W3→W4: gentle drop
        if (prev.w === 3 && p.w === 4) {
            const cp1x = prev.x + (p.x - prev.x) * 0.55;
            const cp2x = prev.x + (p.x - prev.x) * 0.45;
            const cp1y = prev.y + (p.y - prev.y) * 0.15;
            const cp2y = prev.y + (p.y - prev.y) * 0.85;
            return acc + ` C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${p.x} ${p.y}`;
        }
        const cpx = (prev.x + p.x) / 2;
        return acc + ` C ${cpx} ${prev.y} ${cpx} ${p.y} ${p.x} ${p.y}`;
    }, '');

    const fullPath = buildPathCustom(points);

    // "You Are Here" marker: positioned early on W2→W3 segment (~18% in) to show we're close but not yet W3
    const w1 = points[0], w2 = points[1], w3 = points[2];
    // Mirror the same control points used in buildPathCustom for W2→W3
    const cp1_w2_w3 = { x: w2.x + (w3.x - w2.x) * 0.82, y: w2.y + (w3.y - w2.y) * 0.05 };
    const cp2_w2_w3 = { x: w2.x + (w3.x - w2.x) * 0.18, y: w3.y };
    // ~48% into W2→W3: late transition, momentum building, not yet W3 confirmation
    const markerPos = evalCubicBezier(w2, cp1_w2_w3, cp2_w2_w3, w3, 0.48);
    // Colour interpolated between W1 and W2 colours (warm amber)
    const markerColor = '#e8a830';

    // Particle positions: travel along W1→W2 and W2→W3 segments
    const getParticlePos = (t) => {
        const travelEnd = 0.62; // travel up to marker position (~48% into W2→W3)
        const tt = t * travelEnd;
        if (tt < 0.5) {
            const st = tt / 0.5;
            const cp1_w1_w2 = { x: (w1.x + w2.x) / 2, y: w1.y };
            const cp2_w1_w2 = { x: (w1.x + w2.x) / 2, y: w2.y };
            return evalCubicBezier(w1, cp1_w1_w2, cp2_w1_w2, w2, st);
        } else {
            const st = (tt - 0.5) / 0.5;
            return evalCubicBezier(w2, cp1_w2_w3, cp2_w2_w3, w3, st);
        }
    };

    // Clipping rect: travelled up to markerPos.x + small offset
    const clipWidth = markerPos.x + 6;

    // Pulsing ring
    const pulseR = 13 + pulse * 10;
    const pulseOpacity = 0.32 * (1 - pulse);

    return (
        <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible', display: 'block' }}>
                <defs>
                    <filter id="soft_glow" x="-60%" y="-60%" width="220%" height="220%">
                        <feGaussianBlur stdDeviation="2" result="blur"/>
                        <feMerge>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                    <linearGradient id="wave_gradient_full" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%"   stopColor="#f97316"/>
                        <stop offset="24%"  stopColor="#facc15"/>
                        <stop offset="50%"  stopColor="#4ade80"/>
                        <stop offset="76%"  stopColor="#60a5fa"/>
                        <stop offset="100%" stopColor="#c084fc" stopOpacity="0.6"/>
                    </linearGradient>
                    <clipPath id="travelled_clip">
                        <rect x="0" y="0" width={clipWidth} height={H + 20}/>
                    </clipPath>
                </defs>

                {/* Full dim dashed path (future) */}
                <path
                    d={fullPath}
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeDasharray="4 6"
                />

                {/* Travelled gradient path */}
                <path
                    d={fullPath}
                    fill="none"
                    stroke="url(#wave_gradient_full)"
                    strokeWidth={3.5}
                    strokeLinecap="round"
                    filter="url(#soft_glow)"
                    opacity={0.72}
                    clipPath="url(#travelled_clip)"
                />

                {/* Energy particles travelling along path */}
                {particles.map((t, i) => {
                    const pos = getParticlePos(t);
                    const opacity = 0.55 * Math.sin(t * Math.PI);
                    return (
                        <circle
                            key={i}
                            cx={pos.x} cy={pos.y}
                            r={2.2}
                            fill={markerColor}
                            opacity={opacity}
                            style={{ filter: `drop-shadow(0 0 4px ${markerColor}88)` }}
                        />
                    );
                })}

                {/* Wave node dots (W1–W5) */}
                {points.map((p) => {
                    const isPast = p.w < currentWave;
                    return (
                        <g key={p.w}>
                            <text
                                x={p.x}
                                y={p.y - 14}
                                textAnchor="middle"
                                fontSize={10}
                                fontWeight={400}
                                fill={p.color}
                                fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
                                opacity={isPast ? 0.55 : 0.25}
                            >
                                {p.label}
                            </text>
                            <circle
                                cx={p.x} cy={p.y}
                                r={isPast ? 5 : 4}
                                fill={isPast ? p.color : 'rgba(255,255,255,0.06)'}
                                stroke={p.color}
                                strokeWidth={isPast ? 0 : 1}
                                opacity={isPast ? 0.55 : 0.2}
                            />
                        </g>
                    );
                })}

                {/* ── YOU ARE HERE MARKER ── */}
                {/* Pulsing expanding ring */}
                <circle
                    cx={markerPos.x} cy={markerPos.y}
                    r={pulseR}
                    fill="none"
                    stroke={markerColor}
                    strokeWidth={1.2}
                    opacity={pulseOpacity}
                />
                {/* Steady outer rings — layered glow */}
                <circle
                    cx={markerPos.x} cy={markerPos.y}
                    r={20} fill="none"
                    stroke={markerColor} strokeWidth={0.8} opacity={0.1}
                />
                <circle
                    cx={markerPos.x} cy={markerPos.y}
                    r={14} fill="none"
                    stroke={markerColor} strokeWidth={1.5} opacity={0.28}
                    style={{ filter: `drop-shadow(0 0 8px ${markerColor}88)` }}
                />
                {/* Main marker dot — enhanced glow */}
                <circle
                    cx={markerPos.x} cy={markerPos.y}
                    r={9}
                    fill={markerColor}
                    style={{ filter: `drop-shadow(0 0 16px ${markerColor}cc) drop-shadow(0 0 8px ${markerColor}99) drop-shadow(0 0 3px white)` }}
                />
                {/* Inner white core */}
                <circle cx={markerPos.x} cy={markerPos.y} r={2.8} fill="white" opacity={0.88}/>

                {/* "you are here" text label */}
                <text
                    x={markerPos.x}
                    y={markerPos.y - 22}
                    textAnchor="middle"
                    fontSize={6.8}
                    fontWeight={700}
                    fill={markerColor}
                    fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
                    opacity={0.9}
                    letterSpacing="0.02em"
                >
                    ▼ Late Wave 2 Transition
                </text>
            </svg>
        </div>
    );
}

function WaveStepList({ currentWave }) {
    return (
        <div style={{ display:'flex', flexDirection:'column', gap:'0.6rem', minWidth:170 }}>
            {WAVE_STEPS.map(s => {
                const isCurrent = s.num === currentWave;
                const isPast    = s.num < currentWave;
                return (
                    <div key={s.num} style={{ display:'flex', alignItems:'center', gap:'0.65rem' }}>
                        <div style={{
                            width:26, height:26, borderRadius:'50%',
                            display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
                            background: isCurrent ? 'linear-gradient(135deg,#a855f7,#7c3aed)' : isPast ? 'rgba(168,85,247,0.18)' : 'rgba(255,255,255,0.06)',
                            border: isCurrent ? '1.5px solid #a855f7' : '1.5px solid rgba(255,255,255,0.08)',
                            boxShadow: isCurrent ? '0 0 12px #a855f766' : 'none',
                            fontSize:11, fontWeight:700,
                            color: isCurrent ? 'white' : isPast ? '#a855f7' : 'rgba(255,255,255,0.3)',
                        }}>{s.num}</div>
                        <span style={{
                            fontSize: isCurrent ? '0.85rem' : '0.8rem',
                            fontWeight: isCurrent ? 700 : 400,
                            color: isCurrent ? '#ffffff' : isPast ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.28)',
                        }}>{s.label}</span>
                        {isCurrent && (
                            <span style={{ fontSize:'0.65rem', fontWeight:600, color:'#a855f7', marginLeft:2, whiteSpace:'nowrap' }}>We are here</span>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

export default function MarketOrientation({ onEnterVolatilityMode }) {
    const [marketData, setMarketData]             = useState(null);
    const [loading, setLoading]                   = useState(true);
    const [expandedSections, setExpandedSections] = useState({ understanding:false, checklist:false, emotional:false, rules:false });
    const [selectedWave, setSelectedWave]         = useState(null);
    const [showResourceLibrary, setShowResourceLibrary] = useState(false);
    const [showFullAnalysis, setShowFullAnalysis] = useState(false);

    const { data: user } = useQuery({ queryKey:['user'], queryFn:() => base44.auth.me() });
    const toggleSection = s => setExpandedSections(prev => ({ ...prev, [s]: !prev[s] }));

    useEffect(() => {
        setMarketData(evaluateMarketStructure());
        setLoading(false);
    }, [user]);

    const evaluateMarketStructure = () => {
        const lastEvaluation = new Date().toLocaleDateString('en-US',{ month:'short', day:'numeric', year:'numeric', hour:'2-digit', minute:'2-digit' });
        const confirmationChecklist = [
            { criterion:'Price breaks above major resistance',  status:'partial', explanation:'Testing resistance but not confirmed above'  },
            { criterion:'Pullbacks hold above breakout levels', status:'false',   explanation:'No confirmed breakout yet to test'           },
            { criterion:'Higher highs AND higher lows',         status:'true',    explanation:'Price structure shows upward bias'           },
            { criterion:'Volume expands on green days',         status:'partial', explanation:'Intermittent volume increase, not sustained' },
            { criterion:'Multiple assets trend together',       status:'true',    explanation:'BTC, ETH moving in correlation'              },
            { criterion:'Bad news fails to move price',         status:'false',   explanation:'Price still reactive to headlines'           },
        ];
        const trueCount         = confirmationChecklist.filter(c => c.status==='true').length;
        const confirmationScore = `${trueCount} of ${confirmationChecklist.length}`;
        const currentWave       = 2;
        const waveInfo          = WAVE_CONFIG[currentWave];
        return {
            lastEvaluation, currentWave, waveInfo, confirmationChecklist, confirmationScore, trueCount,
            structuralStatus: trueCount >= 3 ? 'Transitioning' : 'Corrective',
            emotionalRisk:    currentWave===2 ? 'High (Shake-out Phase)' : currentWave===5 ? 'High (Euphoria Risk)' : 'Moderate',
            whyUnchanged:     `Today's evaluation shows ${trueCount} of ${confirmationChecklist.length} Wave 3 confirmations met. Price structure remains corrective. Wave phase unchanged until 3+ confirmations persist for multiple days.`,
            marketInputs: { priceStructure:'Range-bound with slight upward bias', trendQuality:'Choppy, not trending', supportResistance:'Testing resistance, support holding', volume:'Below average, inconsistent', multiAsset:'Moderate correlation across majors' },
            newsInputs:   { institutional:'Neutral - no major announcements', regulatory:'Stable - no new developments', macro:'Mixed signals - watching Fed policy', sentiment:'Cautiously optimistic' },
            volatilityLevel: 'normal',
            btcChange24h:    1.2,
        };
    };

    if (loading) return (
        <div className="bg-cosmic-navy-light rounded-2xl p-6 border border-cosmic animate-pulse">
            <div className="h-6 bg-cosmic-navy-lighter rounded w-1/3 mb-4"/>
            <div className="space-y-3"><div className="h-4 bg-cosmic-navy-lighter rounded w-full"/><div className="h-4 bg-cosmic-navy-lighter rounded w-5/6"/></div>
        </div>
    );

    const { waveInfo, currentWave } = marketData;
    const isVolatile = marketData.volatilityLevel==='elevated' || marketData.volatilityLevel==='high';

    return (
        <>
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} style={{ fontFamily:'Inter, ui-sans-serif, system-ui, sans-serif', overflow: 'visible' }}>

            {/* ── HERO CARD ── */}
            <div style={{
                background:'linear-gradient(135deg, #0d0d1a 0%, #110d1f 60%, #0d0d1a 100%)',
                border:'1px solid rgba(168,85,247,0.18)',
                borderRadius:'1.5rem',
                overflow:'hidden',
                position:'relative',
                marginBottom:'1rem',
            }}>
                <div style={{ position:'absolute', top:-60, right:-40, width:260, height:260, background:'radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)', pointerEvents:'none' }}/>
                <div style={{ position:'absolute', bottom:0, left:0, right:0, height:80, background:'linear-gradient(to top, rgba(88,28,220,0.12) 0%, transparent 100%)', pointerEvents:'none' }}/>

                {/* Header row */}
                <div style={{ padding:'1.25rem 1.5rem 0', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                        <span style={{ fontSize:'0.7rem', fontWeight:700, letterSpacing:'0.12em', color:'#a855f7' }}>MARKET ORIENTATION</span>
                        <Info size={13} color="rgba(168,85,247,0.5)"/>
                    </div>
                    <motion.button
                        onClick={() => setShowResourceLibrary(true)}
                        animate={{ boxShadow:['0 0 8px rgba(168,85,247,0.15)','0 0 18px rgba(168,85,247,0.3)','0 0 8px rgba(168,85,247,0.15)'] }}
                        transition={{ duration:2.8, repeat:Infinity, ease:'easeInOut' }}
                        whileTap={{ scale:0.97 }}
                        style={{ background:'transparent', border:'1px solid rgba(168,85,247,0.35)', borderRadius:'0.5rem', padding:'0.3rem 0.75rem', fontSize:'0.72rem', fontWeight:600, color:'#c084fc', cursor:'pointer' }}
                    >Why This Matters →</motion.button>
                </div>

                {/* Main row: title + step list side by side */}
                <div style={{ padding:'1.25rem 1.5rem 1rem', display:'flex', alignItems:'flex-start', gap:'1.5rem', flexWrap:'wrap' }}>
                    <div style={{ flex:'1 1 160px', minWidth:0 }}>
                        <div style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.4)', marginBottom:'0.25rem' }}>We are in</div>
                        <div style={{ fontSize:'clamp(2.4rem,6vw,3.2rem)', fontWeight:900, letterSpacing:'-0.02em', lineHeight:1, color:waveInfo.hex, textShadow:`0 0 32px ${waveInfo.hex}88`, marginBottom:'0.35rem' }}>
                            WAVE {currentWave}
                        </div>
                        <div style={{ fontSize:'1rem', fontWeight:600, color:'white', marginBottom:'0.45rem' }}>{waveInfo.phase}</div>
                        {/* Late Wave 2 Transition badge */}
                        {currentWave === 2 && (
                            <div style={{ display:'inline-flex', alignItems:'center', gap:'0.35rem', background:'rgba(168,85,247,0.1)', border:'1px solid rgba(168,85,247,0.28)', borderRadius:'999px', padding:'0.22rem 0.7rem', marginBottom:'0.6rem', boxShadow:'0 0 10px rgba(168,85,247,0.12)' }}>
                                <div style={{ width:5, height:5, borderRadius:'50%', background:'#a855f7', boxShadow:'0 0 6px #a855f7' }}/>
                                <span style={{ fontSize:'0.68rem', fontWeight:600, color:'#c084fc', letterSpacing:'0.04em' }}>Late Wave 2 Transition</span>
                            </div>
                        )}
                        <p style={{ fontSize:'0.82rem', color:'rgba(255,255,255,0.5)', lineHeight:1.6, margin:'0 0 1rem', maxWidth:300 }}>{waveInfo.description}</p>
                        <motion.button
                            whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
                            onClick={() => setShowFullAnalysis(v => !v)}
                            style={{ display:'inline-flex', alignItems:'center', gap:'0.4rem', background: showFullAnalysis ? 'rgba(168,85,247,0.28)' : 'rgba(168,85,247,0.12)', border:'1px solid rgba(168,85,247,0.5)', borderRadius:'0.6rem', padding:'0.55rem 1.1rem', fontSize:'0.8rem', fontWeight:600, color:'#c084fc', cursor:'pointer' }}
                        >{showFullAnalysis ? 'Hide Analysis' : 'View Full Analysis'} <ChevronRight size={14} style={{ transform: showFullAnalysis ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }}/></motion.button>
                    </div>
                    <div style={{ flexShrink:0 }}>
                        <WaveStepList currentWave={currentWave}/>
                    </div>
                </div>

                {/* Chart row: full width, own breathing room */}
                <div style={{ padding:'0.5rem 1.5rem 1.75rem', display:'flex', justifyContent:'center' }}>
                    <WaveLineChart currentWave={currentWave}/>
                </div>

                {/* ── WHY WE'RE HERE PANEL ── */}
                <div style={{ margin:'0 1.5rem 1.75rem', padding:'1rem 1.1rem', background:'rgba(255,255,255,0.03)', border:'1px solid rgba(168,85,247,0.1)', borderRadius:'0.875rem' }}>
                    <div style={{ fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.1em', color:'#a855f7', marginBottom:'0.6rem' }}>WHY WE'RE HERE</div>
                    <p style={{ margin:'0 0 0.55rem', fontSize:'0.79rem', color:'rgba(255,255,255,0.5)', lineHeight:1.65 }}>
                        Markets rarely move from fear directly into euphoria. Wave 2 is where confidence slowly returns while most people remain uncertain.
                    </p>
                    <p style={{ margin:'0 0 0.55rem', fontSize:'0.79rem', color:'rgba(255,255,255,0.5)', lineHeight:1.65 }}>
                        Historically, this stage is where infrastructure expands, liquidity begins rotating back into markets, and patient investors position before broader public excitement arrives.
                    </p>
                    <p style={{ margin:0, fontSize:'0.75rem', color:'rgba(255,255,255,0.3)', lineHeight:1.6 }}>
                        <span style={{ color:'rgba(255,255,255,0.45)', fontWeight:500 }}>This does NOT mean guaranteed upside.</span> It means conditions are transitioning from disbelief toward expansion.
                    </p>
                </div>
            </div>

            {/* ── FULL ANALYSIS PANEL ── */}
            <AnimatePresence>
            {showFullAnalysis && (
                <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:'auto' }} exit={{ opacity:0, height:0 }} transition={{ duration:0.28 }} style={{ overflow:'hidden', marginBottom:'1rem' }}>
                <ProGate feature="Full market analysis">
                    <div style={{ background:'linear-gradient(135deg,#0d0d1a,#110d1f)', border:'1px solid rgba(168,85,247,0.15)', borderRadius:'1.5rem', overflow:'hidden' }}>

                        {/* Status cards */}
                        <div style={{ padding:'1.5rem 1.5rem 1rem', display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'0.75rem' }}>
                            {[
                                { label:'Structural Status', value:marketData.structuralStatus },
                                { label:'Emotional Risk',    value:marketData.emotionalRisk    },
                                { label:'Confirmations',     value:marketData.confirmationScore },
                            ].map(item => (
                                <div key={item.label} style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(168,85,247,0.12)', borderRadius:'0.875rem', padding:'0.875rem 1rem' }}>
                                    <div style={{ fontSize:'0.68rem', color:'rgba(255,255,255,0.35)', marginBottom:'0.3rem' }}>{item.label}</div>
                                    <div style={{ fontSize:'0.875rem', fontWeight:600, color:'white' }}>{item.value}</div>
                                </div>
                            ))}
                        </div>

                        {/* Summary */}
                        <div style={{ padding:'0 1.5rem 1.5rem' }}>
                            <div style={{ background:'rgba(168,85,247,0.07)', border:'1px solid rgba(168,85,247,0.15)', borderRadius:'0.875rem', padding:'1rem 1.1rem' }}>
                                <div style={{ fontSize:'0.72rem', fontWeight:700, color:'#a855f7', marginBottom:'0.4rem', letterSpacing:'0.06em' }}>DAILY EVALUATION SUMMARY</div>
                                <p style={{ margin:0, fontSize:'0.82rem', color:'rgba(255,255,255,0.6)', lineHeight:1.65 }}>{marketData.whyUnchanged}</p>
                            </div>
                        </div>

                        {/* Action Panel */}
                        <div style={{ padding:'0 1.5rem 1.5rem' }}>
                            <MarketActionPanel currentWave={currentWave} isConfirmed={true} trueCount={marketData?.trueCount}/>
                        </div>

                        {/* Understanding */}
                        <div style={{ borderTop:'1px solid rgba(255,255,255,0.05)' }}>
                            <button onClick={() => toggleSection('understanding')} style={{ width:'100%', padding:'1rem 1.5rem', display:'flex', alignItems:'center', justifyContent:'space-between', background:'transparent', border:'none', cursor:'pointer' }}>
                                <div style={{ display:'flex', alignItems:'center', gap:'0.6rem' }}>
                                    <Activity size={16} color="#a855f7"/>
                                    <span style={{ fontSize:'0.85rem', fontWeight:500, color:'white' }}>Understanding the 5-Wave Cycle</span>
                                </div>
                                {expandedSections.understanding ? <ChevronUp size={15} color="rgba(255,255,255,0.3)"/> : <ChevronDown size={15} color="rgba(255,255,255,0.3)"/>}
                            </button>
                            <AnimatePresence>
                            {expandedSections.understanding && (
                                <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:0.2}} style={{overflow:'hidden'}}>
                                    <div style={{ padding:'0 1.5rem 1.5rem', display:'flex', flexDirection:'column', gap:'0.75rem' }}>
                                        <div style={{ background:'rgba(255,255,255,0.03)', borderRadius:'0.75rem', padding:'1rem' }}>
                                            <div style={{ fontSize:'0.78rem', fontWeight:600, color:'#a855f7', marginBottom:'0.6rem' }}>Simple Explanation</div>
                                            <div style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.55)', lineHeight:1.65, display:'flex', flexDirection:'column', gap:'0.5rem' }}>
                                                <p style={{margin:0}}>Markets move in patterns driven by crowd psychology. The 5-Wave Cycle is a framework for recognizing where we are in the emotional journey of a trend.</p>
                                                <p style={{margin:0}}>Think of it like seasons: Spring (early growth), Summer (peak expansion), Fall (harvest and transition), Winter (rest and reset).</p>
                                                <p style={{margin:0}}>Understanding which wave we're in helps you align your behavior with the broader cycle—not fight against it.</p>
                                            </div>
                                        </div>
                                        <div style={{ background:'rgba(255,255,255,0.03)', borderRadius:'0.75rem', padding:'1rem' }}>
                                            <div style={{ fontSize:'0.78rem', fontWeight:600, color:'#a855f7', marginBottom:'0.6rem' }}>Wave Breakdown</div>
                                            <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem' }}>
                                                {Object.values(WAVE_CONFIG).map((w,i) => (
                                                    <div key={i} style={{ background:'rgba(255,255,255,0.03)', borderRadius:'0.5rem', padding:'0.6rem 0.75rem' }}>
                                                        <div style={{ fontSize:'0.78rem', fontWeight:600, color:w.hex, marginBottom:'0.2rem' }}>{w.name} – {w.phase}</div>
                                                        <div style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.4)' }}>{w.description}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <p style={{ margin:0, fontSize:'0.72rem', color:'rgba(255,255,255,0.25)', textAlign:'center' }}>This model helps orientation — it does not predict exact dates.</p>
                                    </div>
                                </motion.div>
                            )}
                            </AnimatePresence>
                        </div>

                        {/* Checklist */}
                        <div style={{ borderTop:'1px solid rgba(255,255,255,0.05)' }}>
                            <button onClick={() => toggleSection('checklist')} style={{ width:'100%', padding:'1rem 1.5rem', display:'flex', alignItems:'center', justifyContent:'space-between', background:'transparent', border:'none', cursor:'pointer' }}>
                                <div style={{ display:'flex', alignItems:'center', gap:'0.6rem' }}>
                                    <CheckCircle size={16} color="#a855f7"/>
                                    <span style={{ fontSize:'0.85rem', fontWeight:500, color:'white' }}>Wave 3 Confirmation Checklist</span>
                                </div>
                                {expandedSections.checklist ? <ChevronUp size={15} color="rgba(255,255,255,0.3)"/> : <ChevronDown size={15} color="rgba(255,255,255,0.3)"/>}
                            </button>
                            <AnimatePresence>
                            {expandedSections.checklist && (
                                <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:0.2}} style={{overflow:'hidden'}}>
                                    <div style={{ padding:'0 1.5rem 1.5rem', display:'flex', flexDirection:'column', gap:'0.5rem' }}>
                                        {marketData.confirmationChecklist.map((item,idx) => (
                                            <div key={idx} style={{ background:'rgba(255,255,255,0.03)', borderRadius:'0.65rem', padding:'0.75rem 1rem' }}>
                                                <div style={{ display:'flex', alignItems:'flex-start', gap:'0.6rem' }}>
                                                    {item.status==='true' ? <CheckCircle size={15} color="#4ade80" style={{flexShrink:0,marginTop:1}}/> : item.status==='partial' ? <AlertCircle size={15} color="#facc15" style={{flexShrink:0,marginTop:1}}/> : <Circle size={15} color="rgba(255,255,255,0.2)" style={{flexShrink:0,marginTop:1}}/>}
                                                    <div>
                                                        <div style={{ fontSize:'0.8rem', color:'white', marginBottom:'0.2rem' }}>{item.criterion}</div>
                                                        <div style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.38)' }}>{item.explanation}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        <div style={{ background:'rgba(168,85,247,0.07)', borderRadius:'0.65rem', padding:'0.75rem 1rem', fontSize:'0.75rem', color:'rgba(255,255,255,0.4)' }}>
                                            <strong style={{color:'rgba(255,255,255,0.7)'}}>Decision Rule:</strong> Wave advances only when 3+ confirmations are TRUE and persist for multiple days.
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                            </AnimatePresence>
                        </div>

                        {/* Emotional Map */}
                        <div style={{ borderTop:'1px solid rgba(255,255,255,0.05)' }}>
                            <button onClick={() => toggleSection('emotional')} style={{ width:'100%', padding:'1rem 1.5rem', display:'flex', alignItems:'center', justifyContent:'space-between', background:'transparent', border:'none', cursor:'pointer' }}>
                                <div style={{ display:'flex', alignItems:'center', gap:'0.6rem' }}>
                                    <Activity size={16} color={waveInfo.hex}/>
                                    <span style={{ fontSize:'0.85rem', fontWeight:500, color:'white' }}>Emotional Map: {waveInfo.name}</span>
                                </div>
                                {expandedSections.emotional ? <ChevronUp size={15} color="rgba(255,255,255,0.3)"/> : <ChevronDown size={15} color="rgba(255,255,255,0.3)"/>}
                            </button>
                            <AnimatePresence>
                            {expandedSections.emotional && (
                                <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:0.2}} style={{overflow:'hidden'}}>
                                    <div style={{ padding:'0 1.5rem 1.5rem', display:'flex', flexDirection:'column', gap:'0.5rem' }}>
                                        <div style={{ background:'rgba(255,255,255,0.03)', borderRadius:'0.75rem', padding:'1rem' }}>
                                            <div style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.35)', marginBottom:'0.4rem' }}>Expected Emotion</div>
                                            <div style={{ fontSize:'1rem', fontWeight:600, color:waveInfo.hex, marginBottom:'0.5rem' }}>{waveInfo.emotion}</div>
                                            <div style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.55)', lineHeight:1.6 }}>{waveInfo.feeling}</div>
                                        </div>
                                        {Object.values(WAVE_CONFIG).map(w => (
                                            <div key={w.name} style={{ background:'rgba(255,255,255,0.03)', border: w.name===waveInfo.name ? `1px solid ${waveInfo.hex}44` : '1px solid transparent', borderRadius:'0.65rem', padding:'0.65rem 0.875rem', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                                                <span style={{ fontSize:'0.8rem', fontWeight:500, color:'white' }}>{w.name}</span>
                                                <span style={{ fontSize:'0.75rem', color:w.hex }}>{w.emotion}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                            </AnimatePresence>
                        </div>

                        {/* No-Panic Rulebook */}
                        <div style={{ borderTop:'1px solid rgba(255,255,255,0.05)' }}>
                            <button onClick={() => toggleSection('rules')} style={{ width:'100%', padding:'1rem 1.5rem', display:'flex', alignItems:'center', justifyContent:'space-between', background:'transparent', border:'none', cursor:'pointer' }}>
                                <div style={{ display:'flex', alignItems:'center', gap:'0.6rem' }}>
                                    <Shield size={16} color="#a855f7"/>
                                    <span style={{ fontSize:'0.85rem', fontWeight:500, color:'white' }}>No-Panic Rulebook</span>
                                </div>
                                {expandedSections.rules ? <ChevronUp size={15} color="rgba(255,255,255,0.3)"/> : <ChevronDown size={15} color="rgba(255,255,255,0.3)"/>}
                            </button>
                            <AnimatePresence>
                            {expandedSections.rules && (
                                <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:0.2}} style={{overflow:'hidden'}}>
                                    <div style={{ padding:'0 1.5rem 1.5rem', display:'flex', flexDirection:'column', gap:'0.5rem' }}>
                                        {NO_PANIC_RULES.map((rule,idx) => (
                                            <div key={idx} style={{ background:'rgba(255,255,255,0.03)', borderRadius:'0.65rem', padding:'0.75rem 1rem', display:'flex', alignItems:'center', gap:'0.6rem' }}>
                                                <Shield size={13} color="#a855f7" style={{flexShrink:0}}/>
                                                <span style={{ fontSize:'0.82rem', color:'rgba(255,255,255,0.75)' }}>{rule}</span>
                                            </div>
                                        ))}
                                        <div style={{ background:'rgba(168,85,247,0.07)', borderRadius:'0.65rem', padding:'0.75rem', fontSize:'0.72rem', color:'rgba(255,255,255,0.3)', textAlign:'center' }}>
                                            Rules do not change with headlines.
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                            </AnimatePresence>
                        </div>

                    </div>
                </ProGate>
                </motion.div>
            )}
            </AnimatePresence>

        </motion.div>

        <AnimatePresence>
        {showResourceLibrary && (
            <>
                <motion.div key="rl-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
                    className="fixed inset-0 z-[109] bg-black/50" onClick={() => setShowResourceLibrary(false)}/>
                <WaveResourceLibrary key="rl-panel" currentWave={currentWave} trueCount={marketData?.trueCount} onClose={() => setShowResourceLibrary(false)}/>
            </>
        )}
        </AnimatePresence>
        </>
    );
}