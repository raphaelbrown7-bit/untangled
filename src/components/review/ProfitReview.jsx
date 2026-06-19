import { useState } from 'react';
import { ds } from '@/lib/ds';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield, TrendingUp, Clock, ChevronDown, ChevronUp,
    Layers, AlertTriangle, CheckCircle2, Info, Zap, Brain,
    Lock, Eye, Vault, ArrowRight
} from 'lucide-react';

// ─── Demo Portfolio Data ─────────────────────────────────────────────────────
const HOLDINGS = [
    { id:1, coin:'BTC',  name:'Bitcoin',   emoji:'₿', buyDate:'Jan 15, 2023', daysHeld:487, avgCost:26400, currentPrice:67200, amount:0.42,  color:'#f59e0b', status:'long',  label:'Long-Term ✓',        labelColor:'#4ade80' },
    { id:2, coin:'ETH',  name:'Ethereum',  emoji:'Ξ', buyDate:'Jun 8, 2023',  daysHeld:312, avgCost:1840,  currentPrice:3540,  amount:2.1,   color:'#60a5fa', status:'long',  label:'Long-Term ✓',        labelColor:'#4ade80' },
    { id:3, coin:'SOL',  name:'Solana',    emoji:'◎', buyDate:'Nov 20, 2023', daysHeld:147, avgCost:56,    currentPrice:178,   amount:18,    color:'#a855f7', status:'near',  label:'218 days left',      labelColor:'#fbbf24' },
    { id:4, coin:'LINK', name:'Chainlink', emoji:'⬡', buyDate:'Mar 5, 2024',  daysHeld:73,  avgCost:14.2,  currentPrice:18.6,  amount:85,    color:'#3b82f6', status:'short', label:'Recently Bought',    labelColor:'#60a5fa' },
    { id:5, coin:'MATIC',name:'Polygon',   emoji:'◆', buyDate:'Apr 22, 2024', daysHeld:25,  avgCost:0.88,  currentPrice:0.71,  amount:1200,  color:'#8b5cf6', status:'high',  label:'In Loss · Watch',    labelColor:'#f87171' },
];

const WAVE_GUIDANCE = {
    1: { label:'Wave 1 — Accumulation',      color:'#f97316', action:'Hold everything. Be patient. Markets are still recovering.' },
    2: { label:'Wave 2 — Building Momentum', color:'#a855f7', action:'Protect what you own. Avoid selling from fear. We are here now.' },
    3: { label:'Wave 3 — Strongest Growth',  color:'#4ade80', action:'Controlled profit-taking is okay. Avoid FOMO-buying at peaks.' },
    4: { label:'Wave 4 — Protection Phase',  color:'#facc15', action:'Rotate short-term positions carefully. Protect your Wave 3 gains.' },
    5: { label:'Wave 5 — Peak Awareness',    color:'#f87171', action:'Maximum caution. Protect long-term vault. Reduce emotional exposure.' },
};

// ─── Section Header ──────────────────────────────────────────────────────────
function SectionHeader({ num, icon: Icon, color, title, subtitle, tip }) {
    return (
        <div style={{ marginBottom:'1rem' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'0.6rem', marginBottom:'0.3rem' }}>
                <div style={{ width:24, height:24, borderRadius:'50%', background:`${color}22`, border:`1px solid ${color}44`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <span style={{ fontSize:'0.65rem', fontWeight:800, color }}>{num}</span>
                </div>
                <Icon size={15} color={color} strokeWidth={1.5}/>
                <h3 style={{ margin:0, fontSize:'0.95rem', fontWeight:700, color:'white' }}>{title}</h3>
            </div>
            <p style={{ margin:'0 0 0.6rem 2.1rem', fontSize:'0.78rem', color:'rgba(255,255,255,0.38)', lineHeight:1.5 }}>{subtitle}</p>
            {tip && (
                <div style={{ marginLeft:'2.1rem', background:'rgba(168,85,247,0.07)', border:'1px solid rgba(168,85,247,0.15)', borderRadius:'0.75rem', padding:'0.65rem 0.875rem', display:'flex', gap:'0.6rem', alignItems:'flex-start' }}>
                    <Info size={13} color="#c084fc" style={{ flexShrink:0, marginTop:1 }}/>
                    <span style={{ fontSize:'0.76rem', color:'rgba(255,255,255,0.55)', lineHeight:1.6 }}>{tip}</span>
                </div>
            )}
        </div>
    );
}

// ─── Section Bridge — strategic connector between sections ───────────────────
function Bridge({ message, nextLabel, color = '#a855f7' }) {
    return (
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'0.35rem', margin:'0.25rem 0 1.5rem', textAlign:'center' }}>
            <div style={{ width:1, height:28, background:`linear-gradient(to bottom, transparent, ${color}55)` }}/>
            <div style={{ background:`${color}10`, border:`1px solid ${color}28`, borderRadius:999, padding:'0.35rem 1rem', display:'flex', alignItems:'center', gap:'0.5rem' }}>
                <span style={{ fontSize:'0.73rem', color:'rgba(255,255,255,0.45)', fontStyle:'italic' }}>{message}</span>
                <ArrowRight size={12} color={color}/>
                <span style={{ fontSize:'0.73rem', fontWeight:600, color }}>{nextLabel}</span>
            </div>
            <div style={{ width:1, height:20, background:`linear-gradient(to bottom, ${color}55, transparent)` }}/>
        </div>
    );
}

// ─── Holding Ring Visual ─────────────────────────────────────────────────────
function HoldingRing() {
    return (
        <div style={{ position:'relative', width:140, height:140, flexShrink:0 }}>
            <div style={{ position:'absolute', inset:-10, borderRadius:'50%', background:'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)', pointerEvents:'none' }}/>
            <svg width={140} height={140} viewBox="0 0 140 140">
                <defs>
                    <linearGradient id="r_lt" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#4ade80"/><stop offset="100%" stopColor="#22c55e"/>
                    </linearGradient>
                    <linearGradient id="r_nr" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fbbf24"/><stop offset="100%" stopColor="#f59e0b"/>
                    </linearGradient>
                    <linearGradient id="r_st" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#60a5fa"/><stop offset="100%" stopColor="#3b82f6"/>
                    </linearGradient>
                </defs>
                <circle cx={70} cy={70} r={56} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={12}/>
                <circle cx={70} cy={70} r={56} fill="none" stroke="url(#r_lt)" strokeWidth={12}
                    strokeDasharray={`${2*Math.PI*56*0.55} ${2*Math.PI*56}`}
                    strokeDashoffset={2*Math.PI*56*0.25} strokeLinecap="round"
                    style={{ filter:'drop-shadow(0 0 5px rgba(74,222,128,0.5))' }}/>
                <circle cx={70} cy={70} r={56} fill="none" stroke="url(#r_nr)" strokeWidth={12}
                    strokeDasharray={`${2*Math.PI*56*0.22} ${2*Math.PI*56}`}
                    strokeDashoffset={2*Math.PI*56*-0.30} strokeLinecap="round"
                    style={{ filter:'drop-shadow(0 0 5px rgba(251,191,36,0.4))' }}/>
                <circle cx={70} cy={70} r={56} fill="none" stroke="url(#r_st)" strokeWidth={12}
                    strokeDasharray={`${2*Math.PI*56*0.16} ${2*Math.PI*56}`}
                    strokeDashoffset={2*Math.PI*56*-0.52} strokeLinecap="round"
                    style={{ filter:'drop-shadow(0 0 5px rgba(96,165,250,0.4))' }}/>
                <text x={70} y={64} textAnchor="middle" fontSize={20} fontWeight={800} fill="white">5</text>
                <text x={70} y={79} textAnchor="middle" fontSize={8} fill="rgba(255,255,255,0.4)">positions</text>
            </svg>
        </div>
    );
}

// ─── Summary Stat Card ───────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, sub, color }) {
    return (
        <div style={{ background:'rgba(10,10,20,0.55)', backdropFilter:'blur(6px)', WebkitBackdropFilter:'blur(6px)', border:`1px solid ${color}22`, borderRadius:'1rem', padding:'1rem', position:'relative', overflow:'hidden' }}>
            <div style={{ position:'absolute', top:-16, right:-16, width:64, height:64, background:`radial-gradient(circle, ${color}15, transparent 70%)` }}/>
            <Icon size={16} color={color} strokeWidth={1.5} style={{ marginBottom:'0.45rem' }}/>
            <div style={{ fontSize:'0.65rem', color:'rgba(255,255,255,0.35)', marginBottom:'0.2rem', letterSpacing:'0.04em', lineHeight:1.3 }}>{label}</div>
            <div style={{ fontSize:'1.25rem', fontWeight:800, color, lineHeight:1, marginBottom:'0.2rem' }}>{value}</div>
            <div style={{ fontSize:'0.67rem', color:'rgba(255,255,255,0.32)', lineHeight:1.3 }}>{sub}</div>
        </div>
    );
}

// ─── FIFO Position Card ──────────────────────────────────────────────────────
function FIFOCard({ h }) {
    const [open, setOpen] = useState(false);
    const gainPct  = ((h.currentPrice - h.avgCost) / h.avgCost * 100).toFixed(1);
    const gainAbs  = ((h.currentPrice - h.avgCost) * h.amount).toFixed(0);
    const isUp     = gainPct >= 0;
    const daysLeft = h.daysHeld >= 365 ? 0 : 365 - h.daysHeld;
    const barPct   = Math.min(h.daysHeld / 365, 1);

    const bg = { long:'rgba(74,222,128,0.07)', near:'rgba(251,191,36,0.07)', short:'rgba(96,165,250,0.07)', high:'rgba(248,113,113,0.07)' };
    const bo = { long:'rgba(74,222,128,0.2)', near:'rgba(251,191,36,0.2)', short:'rgba(96,165,250,0.18)', high:'rgba(248,113,113,0.2)' };
    const barGrad = { long:'linear-gradient(90deg,#16a34a,#4ade80)', near:'linear-gradient(90deg,#d97706,#fbbf24)', short:'linear-gradient(90deg,#2563eb,#60a5fa)', high:'linear-gradient(90deg,#dc2626,#f87171)' };

    // Plain-English note per status
    const note = {
        long:  `✓ You've owned this for over 1 year. If you sold now, it may qualify for a lower tax rate. No rush — your patience is already paying off.`,
        near:  `Almost there. ${daysLeft} more days and this crosses into long-term territory. Selling before then may cost more in taxes. Consider waiting.`,
        short: `Bought recently. Selling now would likely be taxed at a higher rate. No action needed — just be aware.`,
        high:  `This position is currently at a loss AND was bought recently. Selling now locks in a loss. Give it time or review with a professional.`,
    }[h.status];

    return (
        <div style={{ background: bg[h.status], border:`1px solid ${bo[h.status]}`, borderRadius:'1rem', overflow:'hidden' }}>
            {/* Header row — always visible */}
            <button onClick={() => setOpen(o => !o)} style={{ width:'100%', background:'transparent', border:'none', cursor:'pointer', padding:'1rem 1.1rem', textAlign:'left' }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:'0.65rem' }}>
                        <div style={{ width:34, height:34, borderRadius:'50%', background:`${h.color}22`, border:`1px solid ${h.color}44`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.95rem', flexShrink:0 }}>
                            {h.emoji}
                        </div>
                        <div>
                            <div style={{ fontSize:'0.9rem', fontWeight:700, color:'white', display:'flex', alignItems:'center', gap:'0.4rem' }}>
                                {h.coin}
                                <span style={{ fontSize:'0.62rem', fontWeight:700, color:h.labelColor, background:`${h.labelColor}15`, border:`1px solid ${h.labelColor}28`, borderRadius:999, padding:'0.15rem 0.5rem' }}>
                                    {h.label}
                                </span>
                            </div>
                            <div style={{ fontSize:'0.7rem', color:'rgba(255,255,255,0.38)', marginTop:'0.1rem' }}>
                                Owned {h.daysHeld} days · Bought {h.buyDate}
                            </div>
                        </div>
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
                        <div style={{ textAlign:'right' }}>
                            <div style={{ fontSize:'0.88rem', fontWeight:700, color: isUp ? '#4ade80' : '#f87171' }}>
                                {isUp ? '+' : ''}{gainPct}%
                            </div>
                            <div style={{ fontSize:'0.65rem', color:'rgba(255,255,255,0.32)' }}>est. gain</div>
                        </div>
                        {open ? <ChevronUp size={14} color="rgba(255,255,255,0.3)"/> : <ChevronDown size={14} color="rgba(255,255,255,0.3)"/>}
                    </div>
                </div>

                {/* Holding bar — always visible */}
                <div style={{ marginTop:'0.75rem' }}>
                    <div style={{ height:4, background:'rgba(255,255,255,0.06)', borderRadius:999, overflow:'hidden' }}>
                        <motion.div initial={{ width:0 }} animate={{ width:`${barPct*100}%` }} transition={{ duration:1.1, ease:'easeOut', delay:0.2 }}
                            style={{ height:'100%', background: barGrad[h.status], borderRadius:999 }}/>
                    </div>
                    <div style={{ display:'flex', justifyContent:'space-between', marginTop:'0.25rem' }}>
                        <span style={{ fontSize:'0.6rem', color:'rgba(255,255,255,0.25)' }}>Day 0</span>
                        <span style={{ fontSize:'0.6rem', color:'rgba(255,255,255,0.25)' }}>1 Year (Long-Term)</span>
                    </div>
                </div>
            </button>

            {/* Expandable detail */}
            <AnimatePresence>
            {open && (
                <motion.div initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }} exit={{ height:0, opacity:0 }} transition={{ duration:0.22 }} style={{ overflow:'hidden' }}>
                    <div style={{ padding:'0 1.1rem 1rem', borderTop:'1px solid rgba(255,255,255,0.05)' }}>
                        {/* Stats */}
                        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'0.5rem', paddingTop:'0.875rem', marginBottom:'0.875rem' }}>
                            <div>
                                <div style={{ fontSize:'0.63rem', color:'rgba(255,255,255,0.3)' }}>You Paid</div>
                                <div style={{ fontSize:'0.82rem', fontWeight:600, color:'rgba(255,255,255,0.75)' }}>${h.avgCost.toLocaleString()}</div>
                            </div>
                            <div>
                                <div style={{ fontSize:'0.63rem', color:'rgba(255,255,255,0.3)' }}>Now Worth</div>
                                <div style={{ fontSize:'0.82rem', fontWeight:600, color:'rgba(255,255,255,0.75)' }}>${h.currentPrice.toLocaleString()}</div>
                            </div>
                            <div>
                                <div style={{ fontSize:'0.63rem', color:'rgba(255,255,255,0.3)' }}>Est. Profit</div>
                                <div style={{ fontSize:'0.82rem', fontWeight:700, color: isUp ? '#4ade80' : '#f87171' }}>
                                    {isUp ? '+' : '-'}${Math.abs(Number(gainAbs)).toLocaleString()}
                                </div>
                            </div>
                        </div>
                        {/* Plain-English note */}
                        <div style={{ background:'rgba(0,0,0,0.25)', borderRadius:'0.625rem', padding:'0.75rem 0.875rem', fontSize:'0.77rem', color:'rgba(255,255,255,0.6)', lineHeight:1.65 }}>
                            {note}
                        </div>
                    </div>
                </motion.div>
            )}
            </AnimatePresence>
        </div>
    );
}

// ─── Sell Simulator ──────────────────────────────────────────────────────────
function SellSimulator() {
    const [selected, setSelected] = useState(HOLDINGS[0]);
    const [sellPct, setSellPct] = useState(25);

    const sellAmount = (selected.amount * sellPct / 100);
    const gainPerCoin = selected.currentPrice - selected.avgCost;
    const totalGain = (gainPerCoin * sellAmount).toFixed(2);
    const isLT = selected.daysHeld >= 365;
    const isUp = gainPerCoin >= 0;
    const remaining = selected.amount - sellAmount;

    return (
        <div style={{ padding:'1.25rem' }}>
            {/* Step 1 — Pick asset */}
            <div style={{ marginBottom:'1.1rem' }}>
                <div style={{ fontSize:'0.68rem', fontWeight:700, color:'rgba(255,255,255,0.35)', letterSpacing:'0.07em', marginBottom:'0.5rem' }}>
                    STEP 1 — WHICH COIN ARE YOU THINKING ABOUT?
                </div>
                <div style={{ display:'flex', gap:'0.45rem', flexWrap:'wrap' }}>
                    {HOLDINGS.map(h => (
                        <button key={h.id} onClick={() => setSelected(h)} style={{
                            background: selected.id===h.id ? `${h.color}20` : 'rgba(255,255,255,0.04)',
                            border:`1px solid ${selected.id===h.id ? h.color+'55' : 'rgba(255,255,255,0.08)'}`,
                            borderRadius:'0.625rem', padding:'0.4rem 0.8rem', cursor:'pointer',
                            fontSize:'0.8rem', fontWeight:600,
                            color: selected.id===h.id ? h.color : 'rgba(255,255,255,0.45)',
                            transition:'all 0.15s',
                        }}>
                            {h.emoji} {h.coin}
                        </button>
                    ))}
                </div>
            </div>

            {/* Step 2 — Pick amount */}
            <div style={{ marginBottom:'1.25rem' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'0.5rem' }}>
                    <div style={{ fontSize:'0.68rem', fontWeight:700, color:'rgba(255,255,255,0.35)', letterSpacing:'0.07em' }}>
                        STEP 2 — HOW MUCH ARE YOU THINKING OF SELLING?
                    </div>
                    <span style={{ fontSize:'0.82rem', fontWeight:700, color:'#c084fc' }}>
                        {sellPct}% · {sellAmount.toFixed(4)} {selected.coin}
                    </span>
                </div>
                <input type="range" min={5} max={100} step={5} value={sellPct}
                    onChange={e => setSellPct(Number(e.target.value))}
                    style={{ width:'100%', accentColor:'#a855f7', cursor:'pointer', height:4 }}/>
                <div style={{ display:'flex', justifyContent:'space-between', marginTop:'0.3rem' }}>
                    <span style={{ fontSize:'0.62rem', color:'rgba(255,255,255,0.22)' }}>Small amount (5%)</span>
                    <span style={{ fontSize:'0.62rem', color:'rgba(255,255,255,0.22)' }}>Everything (100%)</span>
                </div>
            </div>

            {/* Step 3 — Result */}
            <div style={{ fontSize:'0.68rem', fontWeight:700, color:'rgba(255,255,255,0.35)', letterSpacing:'0.07em', marginBottom:'0.6rem' }}>
                STEP 3 — HERE IS WHAT MAY HAPPEN
            </div>
            <div style={{
                background: isLT ? 'rgba(74,222,128,0.07)' : 'rgba(251,191,36,0.07)',
                border:`1px solid ${isLT ? 'rgba(74,222,128,0.22)' : 'rgba(251,191,36,0.22)'}`,
                borderRadius:'0.875rem', padding:'1rem'
            }}>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'0.75rem', marginBottom:'1rem' }}>
                    <div>
                        <div style={{ fontSize:'0.63rem', color:'rgba(255,255,255,0.32)', marginBottom:'0.2rem' }}>Estimated Gain/Loss</div>
                        <div style={{ fontSize:'1.15rem', fontWeight:800, color: isUp ? '#4ade80' : '#f87171' }}>
                            {isUp ? '+' : '-'}${Math.abs(Number(totalGain)).toLocaleString()}
                        </div>
                    </div>
                    <div>
                        <div style={{ fontSize:'0.63rem', color:'rgba(255,255,255,0.32)', marginBottom:'0.2rem' }}>Sale Type</div>
                        <div style={{ fontSize:'0.88rem', fontWeight:700, color: isLT ? '#4ade80' : '#fbbf24' }}>
                            {isLT ? '✓ Long-Term' : '⚡ Short-Term'}
                        </div>
                    </div>
                    <div>
                        <div style={{ fontSize:'0.63rem', color:'rgba(255,255,255,0.32)', marginBottom:'0.2rem' }}>You'd Keep</div>
                        <div style={{ fontSize:'0.88rem', fontWeight:600, color:'rgba(255,255,255,0.7)' }}>
                            {remaining.toFixed(4)} {selected.coin}
                        </div>
                    </div>
                </div>

                {/* Plain-English explanation */}
                <div style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.6)', lineHeight:1.7, borderTop:'1px solid rgba(255,255,255,0.07)', paddingTop:'0.875rem', marginBottom:'0.75rem' }}>
                    {isLT
                        ? <>You've held <strong style={{ color:'white' }}>{selected.coin}</strong> for <strong style={{ color:'white' }}>{selected.daysHeld} days</strong> — over 1 year. That means this sale may qualify as <strong style={{ color:'#4ade80' }}>long-term</strong>, which is generally taxed at a lower rate than short-term gains. You're in a good position. No panic needed.</>
                        : <>You've held <strong style={{ color:'white' }}>{selected.coin}</strong> for only <strong style={{ color:'white' }}>{selected.daysHeld} days</strong>. Selling now would likely count as a <strong style={{ color:'#fbbf24' }}>short-term</strong> gain or loss — often taxed at a higher rate. If you can wait until day 365, the outcome may be different.</>
                    }
                </div>

                {/* Calm reminder */}
                <div style={{ background:'rgba(0,0,0,0.2)', borderRadius:'0.5rem', padding:'0.65rem 0.75rem', fontSize:'0.72rem', color:'rgba(255,255,255,0.38)', fontStyle:'italic', lineHeight:1.5 }}>
                    🧘 This is awareness, not advice. These numbers are estimates. Your situation may differ. Always consult a professional before making tax decisions.
                </div>
            </div>
        </div>
    );
}

// ─── Emotional Insights ──────────────────────────────────────────────────────
function EmotionalInsights() {
    const insights = [
        { icon: Brain,         color:'#a855f7', headline:'You reviewed. That already makes you different.', body:"Most people only look at their portfolio during panic. Reviewing calmly — like right now — is a wealth habit. It compounds silently over time." },
        { icon: AlertTriangle, color:'#fbbf24', headline:'Emotional decisions happen when you feel pressure.',  body:"Prices dropping, news getting loud, everyone talking — that is the exact moment most people make their worst moves. Awareness is your first defense." },
        { icon: Shield,        color:'#4ade80', headline:'Long-term positions take pressure off your decisions.', body:"When you know that your best positions are protected and growing, you don't have to react to every market move. Structure creates calm." },
        { icon: TrendingUp,    color:'#60a5fa', headline:'Discipline is the only strategy that survives every wave.', body:"Strategies change. Markets shift. But the investor who stays consistent, avoids panic, and protects structure — they are still holding when others have already sold." },
    ];
    return (
        <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
            {insights.map((ins, i) => (
                <motion.div key={i} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.08, duration:0.3 }}
                    style={{ display:'flex', gap:'0.875rem', background:'rgba(10,10,20,0.55)', backdropFilter:'blur(6px)', WebkitBackdropFilter:'blur(6px)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:'0.875rem', padding:'0.875rem 1rem' }}>
                    <ins.icon size={17} color={ins.color} strokeWidth={1.5} style={{ flexShrink:0, marginTop:2 }}/>
                    <div>
                        <div style={{ fontSize:'0.82rem', fontWeight:600, color:'rgba(255,255,255,0.85)', marginBottom:'0.25rem' }}>{ins.headline}</div>
                        <div style={{ fontSize:'0.76rem', color:'rgba(255,255,255,0.48)', lineHeight:1.6 }}>{ins.body}</div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}

// ─── Wave Connection ─────────────────────────────────────────────────────────
function WaveConnection({ currentWave }) {
    const guide = WAVE_GUIDANCE[currentWave];
    return (
        <div style={{ background:'rgba(10,10,20,0.55)', backdropFilter:'blur(6px)', WebkitBackdropFilter:'blur(6px)', border:`1px solid ${guide.color}22`, borderRadius:'1.25rem', padding:'1.25rem', position:'relative', overflow:'hidden' }}>
            <div style={{ position:'absolute', top:-30, right:-30, width:110, height:110, background:`radial-gradient(circle, ${guide.color}12, transparent 70%)` }}/>

            <div style={{ display:'inline-flex', alignItems:'center', gap:'0.4rem', background:`${guide.color}15`, border:`1px solid ${guide.color}30`, borderRadius:999, padding:'0.25rem 0.75rem', marginBottom:'0.75rem' }}>
                <div style={{ width:6, height:6, borderRadius:'50%', background:guide.color, boxShadow:`0 0 6px ${guide.color}` }}/>
                <span style={{ fontSize:'0.7rem', fontWeight:700, color:guide.color }}>You are in {guide.label}</span>
            </div>

            <div style={{ fontSize:'0.85rem', fontWeight:600, color:'white', marginBottom:'0.35rem' }}>What this means for your portfolio right now:</div>
            <div style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.55)', lineHeight:1.7, marginBottom:'1rem' }}>{guide.action}</div>

            {/* Wave row */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:'0.4rem' }}>
                {[1,2,3,4,5].map(w => {
                    const wg = WAVE_GUIDANCE[w];
                    const isActive = w === currentWave;
                    return (
                        <div key={w} style={{
                            background: isActive ? `${wg.color}18` : 'rgba(255,255,255,0.03)',
                            border:`1px solid ${isActive ? wg.color+'44' : 'rgba(255,255,255,0.06)'}`,
                            borderRadius:'0.625rem', padding:'0.55rem 0.3rem', textAlign:'center',
                        }}>
                            <div style={{ fontSize:'0.68rem', fontWeight:isActive ? 800 : 400, color: isActive ? wg.color : 'rgba(255,255,255,0.28)' }}>W{w}</div>
                            <div style={{ fontSize:'0.57rem', color: isActive ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.2)', marginTop:'0.2rem', lineHeight:1.3 }}>
                                {['Accum.','Build','Growth','Protect','Caution'][w-1]}
                            </div>
                            {isActive && <div style={{ width:4, height:4, borderRadius:'50%', background:wg.color, margin:'0.3rem auto 0', boxShadow:`0 0 6px ${wg.color}` }}/>}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// ─── Portfolio Structure (Vault) ─────────────────────────────────────────────
function PortfolioVault() {
    const buckets = [
        {
            icon: Shield, color:'#4ade80',
            label:'Long-Term Vault',
            tagline:'Hold. Protect. Let it grow.',
            desc:'These are your most powerful positions. They have been held over 1 year, which often comes with better tax treatment. Do not touch these unless you have a structured plan.',
            items:['₿ BTC — 487 days · +154%', 'Ξ ETH — 312 days · +92%'],
            total:'+$38,240',
        },
        {
            icon: TrendingUp, color:'#60a5fa',
            label:'Growing Toward Protection',
            tagline:'Almost there. Stay patient.',
            desc:'These positions are growing toward long-term status. Selling now would cost more. Waiting patiently is the smart move here — unless something major changes.',
            items:['◎ SOL — 147 days · 218 more days to 1yr', '⬡ LINK — 73 days · 292 more days to 1yr'],
            total:'+$4,780',
        },
        {
            icon: AlertTriangle, color:'#f87171',
            label:'Watch Closely',
            tagline:'Observe. Do not react emotionally.',
            desc:'This position is at a loss and was bought recently. Selling now locks in a real loss. No panicking needed — just monitor it calmly and review with a plan.',
            items:['◆ MATIC — 25 days · -19.3% · in loss'],
            total:'-$204',
        },
    ];

    return (
        <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
            {buckets.map(b => (
                <div key={b.label} style={{ background:'rgba(10,10,20,0.55)', backdropFilter:'blur(6px)', WebkitBackdropFilter:'blur(6px)', border:`1px solid ${b.color}22`, borderRadius:'1rem', padding:'1.1rem', position:'relative', overflow:'hidden' }}>
                    <div style={{ position:'absolute', top:-20, right:-20, width:80, height:80, background:`radial-gradient(circle, ${b.color}12, transparent 70%)` }}/>
                    <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:'0.5rem' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                            <b.icon size={15} color={b.color} strokeWidth={1.5}/>
                            <div>
                                <div style={{ fontSize:'0.85rem', fontWeight:700, color:'white' }}>{b.label}</div>
                                <div style={{ fontSize:'0.68rem', color:b.color, fontWeight:600, marginTop:'0.1rem' }}>{b.tagline}</div>
                            </div>
                        </div>
                        <div style={{ fontSize:'1rem', fontWeight:800, color:b.color }}>{b.total}</div>
                    </div>
                    <div style={{ fontSize:'0.76rem', color:'rgba(255,255,255,0.45)', lineHeight:1.6, marginBottom:'0.65rem' }}>{b.desc}</div>
                    <div style={{ display:'flex', flexDirection:'column', gap:'0.2rem' }}>
                        {b.items.map(item => (
                            <div key={item} style={{ display:'flex', alignItems:'center', gap:'0.4rem', fontSize:'0.72rem', color:'rgba(255,255,255,0.5)' }}>
                                <div style={{ width:4, height:4, borderRadius:'50%', background:b.color, flexShrink:0 }}/>
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

// ─── Safety Card ─────────────────────────────────────────────────────────────
function SafetyCard() {
    return (
        <div style={{ background:'rgba(10,10,20,0.55)', backdropFilter:'blur(6px)', WebkitBackdropFilter:'blur(6px)', border:'1px solid rgba(74,222,128,0.2)', borderRadius:'1.25rem', padding:'1.25rem', position:'relative', overflow:'hidden' }}>
            <div style={{ position:'absolute', top:-30, right:-30, width:110, height:110, background:'radial-gradient(circle, rgba(74,222,128,0.1), transparent 70%)', pointerEvents:'none' }}/>
            <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'0.875rem' }}>
                <div style={{ width:38, height:38, borderRadius:'50%', background:'rgba(74,222,128,0.1)', border:'1px solid rgba(74,222,128,0.28)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <Lock size={17} color="#4ade80" strokeWidth={1.5}/>
                </div>
                <div>
                    <div style={{ fontSize:'0.88rem', fontWeight:700, color:'white' }}>Untangled is read-only. Your funds are always yours.</div>
                    <div style={{ fontSize:'0.72rem', color:'rgba(74,222,128,0.7)', marginTop:'0.1rem' }}>We can see. We cannot touch.</div>
                </div>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.45rem', marginBottom:'1rem' }}>
                {[
                    ['✓','#4ade80','View your balances and positions'],
                    ['✓','#4ade80','Calculate how long you have held coins'],
                    ['✓','#4ade80','Estimate gains and losses before you sell'],
                    ['✓','#4ade80','Organize your portfolio with clarity'],
                    ['✗','#f87171','Move, send, or withdraw any funds'],
                    ['✗','#f87171','Execute any trades or swaps'],
                    ['✗','#f87171','Sign wallet transactions'],
                    ['✗','#f87171','Access or store private keys'],
                ].map(([icon,color,text]) => (
                    <div key={text} style={{ display:'flex', alignItems:'flex-start', gap:'0.4rem', fontSize:'0.74rem', color:'rgba(255,255,255,0.5)', lineHeight:1.4 }}>
                        <span style={{ color, fontWeight:700, flexShrink:0, marginTop:'0.05rem' }}>{icon}</span>
                        {text}
                    </div>
                ))}
            </div>

            <div style={{ background:'rgba(74,222,128,0.06)', border:'1px solid rgba(74,222,128,0.15)', borderRadius:'0.625rem', padding:'0.75rem', fontSize:'0.76rem', color:'rgba(255,255,255,0.5)', lineHeight:1.6 }}>
                Your private keys never leave your wallet. Untangled only reads public portfolio data to help you think more clearly. Nothing more.
            </div>
        </div>
    );
}

// ─── Collapsible Section Wrapper ─────────────────────────────────────────────
function Section({ title, icon: Icon, color, badge, defaultOpen = false, children }) {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div style={{ background:'rgba(10,10,20,0.55)', backdropFilter:'blur(6px)', WebkitBackdropFilter:'blur(6px)', border:`1px solid ${open ? color+'30' : 'rgba(255,255,255,0.08)'}`, borderRadius:'1.25rem', marginBottom:'1rem', overflow:'hidden', transition:'all 0.2s', boxShadow: '0 0 25px rgba(110,70,255,0.07)' }}>
            <button onClick={() => setOpen(o => !o)} style={{ width:'100%', padding:'1rem 1.25rem', background:'transparent', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'0.55rem' }}>
                    <Icon size={15} color={color} strokeWidth={1.5}/>
                    <span style={{ fontSize:'0.92rem', fontWeight:700, color:'white' }}>{title}</span>
                    {badge && (
                        <span style={{ fontSize:'0.62rem', background:`${color}15`, border:`1px solid ${color}30`, borderRadius:999, padding:'0.15rem 0.5rem', color, fontWeight:600 }}>
                            {badge}
                        </span>
                    )}
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                    <span style={{ fontSize:'0.68rem', color:'rgba(255,255,255,0.28)' }}>{open ? 'Hide' : 'Show'}</span>
                    {open ? <ChevronUp size={14} color="rgba(255,255,255,0.3)"/> : <ChevronDown size={14} color="rgba(255,255,255,0.3)"/>}
                </div>
            </button>
            <AnimatePresence>
            {open && (
                <motion.div initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }} exit={{ height:0, opacity:0 }} transition={{ duration:0.25 }} style={{ overflow:'hidden' }}>
                    {children}
                </motion.div>
            )}
            </AnimatePresence>
        </div>
    );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function ProfitReview() {
    const currentWave = 2;

    const stats = [
        { icon: CheckCircle2,  color:'#4ade80', label:'Long-Term Holdings',  value:'2',        sub:'Held over 1 year. Most protected.' },
        { icon: Clock,         color:'#fbbf24', label:'Growing Positions',   value:'2',        sub:'Under 1 year. Gaining status.' },
        { icon: TrendingUp,    color:'#60a5fa', label:'Est. Unrealized Gain', value:'+$38,240', sub:'Across all 5 positions.' },
        { icon: AlertTriangle, color:'#f87171', label:'Watch Position',       value:'1',        sub:'MATIC — in loss, recently bought.' },
        { icon: Shield,        color:'#a855f7', label:'Protected Positions',  value:'2',        sub:'Long-term eligible. Tax-friendly.' },
        { icon: Layers,        color:'#4ade80', label:'Oldest Position',      value:'BTC 487d', sub:'Jan 2023 — your anchor position.' },
    ];

    return (
        <div style={{ fontFamily:'Inter, ui-sans-serif, system-ui, sans-serif' }}>

            {/* ── HERO ─────────────────────────────────────────────────── */}
            <div style={{
                position:'relative', borderRadius:'1.5rem', overflow:'hidden', marginBottom:'1.5rem',
                background:'rgba(10,10,20,0.55)',
                backdropFilter:'blur(6px)',
                WebkitBackdropFilter:'blur(6px)',
                border:'1px solid rgba(255,255,255,0.08)',
            }}>
                <svg viewBox="0 0 800 180" preserveAspectRatio="none" style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:0.65 }}>
                    <defs>
                        <radialGradient id="prh_glow" cx="50%" cy="100%" r="55%">
                            <stop offset="0%" stopColor="rgba(168,85,247,0.3)"/><stop offset="100%" stopColor="transparent"/>
                        </radialGradient>
                    </defs>
                    <path d="M0,155 L60,95 L130,125 L200,65 L280,100 L360,42 L440,85 L520,55 L600,88 L680,48 L760,75 L800,58 L800,180 L0,180 Z" fill="rgba(18,8,42,0.9)"/>
                    <path d="M0,168 L80,120 L160,144 L240,96 L320,128 L400,78 L480,112 L560,85 L640,115 L720,90 L800,105 L800,180 L0,180 Z" fill="rgba(32,12,68,0.92)"/>
                    <path d="M0,178 L100,152 L220,168 L340,148 L460,162 L580,148 L700,158 L800,152 L800,180 L0,180 Z" fill="rgba(50,18,92,0.96)"/>
                    <ellipse cx="400" cy="180" rx="340" ry="44" fill="url(#prh_glow)"/>
                    <polyline points="100,135 200,85 310,105 410,52 520,75 630,48 720,65" fill="none" stroke="rgba(168,85,247,0.45)" strokeWidth="2" strokeLinecap="round" style={{ filter:'drop-shadow(0 0 5px rgba(168,85,247,0.6))' }}/>
                    <circle cx="630" cy="48" r="4" fill="rgba(250,204,21,0.9)" style={{ filter:'drop-shadow(0 0 7px rgba(250,204,21,0.9))' }}/>
                    <circle cx="410" cy="52" r="3" fill="rgba(74,222,128,0.8)" style={{ filter:'drop-shadow(0 0 5px rgba(74,222,128,0.8))' }}/>
                </svg>

                <div style={{ position:'relative', zIndex:2, padding:'1.75rem', display:'flex', alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap', gap:'1rem' }}>
                    <div style={{ flex:1, minWidth:220 }}>
                        <div style={{ fontSize:'0.62rem', fontWeight:700, color:'#c084fc', letterSpacing:'0.12em', marginBottom:'0.5rem' }}>PROFIT REVIEW & FIFO INSIGHTS</div>
                        <h2 style={{ margin:'0 0 0.4rem', fontSize:'clamp(1.25rem,3.5vw,1.65rem)', fontWeight:800, color:'white', lineHeight:1.2 }}>
                            Protect What You Earn
                        </h2>
                        <p style={{ margin:'0 0 1.1rem', fontSize:'0.82rem', color:'rgba(255,255,255,0.46)', lineHeight:1.6, maxWidth:360 }}>
                            Calm awareness of your positions — before emotions make the decision for you.
                        </p>
                        <div style={{ display:'flex', gap:'0.45rem', flexWrap:'wrap' }}>
                            {[['#4ade80','2 Protected'],['#fbbf24','2 Growing'],['#a855f7','Wave 2 — Build']].map(([c,l]) => (
                                <div key={l} style={{ background:`${c}12`, border:`1px solid ${c}28`, borderRadius:999, padding:'0.28rem 0.7rem', fontSize:'0.7rem', fontWeight:600, color:c }}>
                                    {l}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div style={{ paddingRight:'6rem', paddingTop:'0.25rem' }}>
                        <HoldingRing/>
                        <div style={{ display:'flex', flexDirection:'column', gap:'0.3rem', marginTop:'0.75rem' }}>
                            {[['#4ade80','Long-Term (2)'],['#fbbf24','Near 1yr (1)'],['#60a5fa','Short-Term (2)']].map(([c,l]) => (
                                <div key={l} style={{ display:'flex', alignItems:'center', gap:'0.35rem' }}>
                                    <div style={{ width:7, height:7, borderRadius:2, background:c }}/>
                                    <span style={{ fontSize:'0.63rem', color:'rgba(255,255,255,0.45)' }}>{l}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── SECTION 1: PORTFOLIO SNAPSHOT ────────────────────────── */}
            <SectionHeader
                num="1" icon={Layers} color="#a855f7"
                title="Your Portfolio at a Glance"
                subtitle="A simple, honest overview of where everything stands right now."
                tip="These numbers are estimates based on demo data. They help you see the big picture without getting lost in the details."
            />
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'0.75rem', marginBottom:'0' }}>
                {stats.map(s => <StatCard key={s.label} {...s}/>)}
            </div>

            <Bridge
                message="Now that you see the big picture, let's zoom in."
                nextLabel="How long have you held each coin?"
                color="#fbbf24"
            />

            {/* ── SECTION 2: FIFO TIMELINE ─────────────────────────────── */}
            <SectionHeader
                num="2" icon={Clock} color="#fbbf24"
                title="How Long Have You Held Each Coin?"
                subtitle="The longer you hold, the more protected your position may be."
                tip={`"FIFO" simply means: when you sell some coins, the ones you bought FIRST are counted as sold first. This affects how your gains are calculated. Tap any coin below to understand it.`}
            />
            <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem', marginBottom:'0' }}>
                {HOLDINGS.map(h => <FIFOCard key={h.id} h={h}/>)}
            </div>

            <Bridge
                message="You know what you hold. Now ask yourself:"
                nextLabel="What happens if I sell?"
                color="#a855f7"
            />

            {/* ── SECTION 3: SELL SIMULATOR ────────────────────────────── */}
            <SectionHeader
                num="3" icon={Zap} color="#a855f7"
                title="What Would Happen If I Sold?"
                subtitle="Explore possibilities calmly before making a move."
                tip="This tool is for thinking — not for doing. Use it to understand the impact of a potential sale before emotions take over."
            />
            <Section title="Open Sell Simulator" icon={Zap} color="#a855f7" badge="Awareness Tool" defaultOpen={true}>
                <SellSimulator/>
            </Section>

            <Bridge
                message="Now you've seen the numbers. Here's what protects them long-term."
                nextLabel="The mindset behind good decisions"
                color="#c084fc"
            />

            {/* ── SECTION 4: EMOTIONAL AWARENESS ──────────────────────── */}
            <SectionHeader
                num="4" icon={Brain} color="#c084fc"
                title="Emotional Discipline — Why It Matters"
                subtitle="Your behavior with money is just as important as the money itself."
                tip="The investors who build long-term wealth are not the ones who are always right. They are the ones who don't react emotionally when it gets hard."
            />
            <div style={{ marginBottom:'0' }}>
                <EmotionalInsights/>
            </div>

            <Bridge
                message="Discipline is the foundation. Now align it with the market."
                nextLabel="Where are we in the cycle?"
                color="#a855f7"
            />

            {/* ── SECTION 5: MARKET WAVE ────────────────────────────────── */}
            <SectionHeader
                num="5" icon={TrendingUp} color="#a855f7"
                title="Where Are We in the Market Cycle?"
                subtitle="Your portfolio decisions should match the current wave — not the latest headline."
            />
            <div style={{ marginBottom:'0' }}>
                <WaveConnection currentWave={currentWave}/>
            </div>

            <Bridge
                message="You know the wave. Now see how your portfolio fits inside it."
                nextLabel="Organize your positions clearly"
                color="#4ade80"
            />

            {/* ── SECTION 6: PORTFOLIO STRUCTURE ───────────────────────── */}
            <SectionHeader
                num="6" icon={Shield} color="#4ade80"
                title="Your Portfolio — Organized Simply"
                subtitle="Three buckets. Clear purpose. No confusion."
                tip="Think of your portfolio in three groups: what to protect, what to grow, and what to watch. This structure stops reactive decisions before they happen."
            />
            <div style={{ marginBottom:'0' }}>
                <PortfolioVault/>
            </div>

            <Bridge
                message="Your structure is clear. One last thing before you move forward."
                nextLabel="Your safety & privacy"
                color="#4ade80"
            />

            {/* ── SECTION 7: SAFETY ────────────────────────────────────── */}
            <SectionHeader
                num="7" icon={Lock} color="#4ade80"
                title="Your Safety & Privacy"
                subtitle="Understand exactly what Untangled can and cannot do."
            />
            <div style={{ marginBottom:'0' }}>
                <SafetyCard/>
            </div>

            <Bridge
                message="You're informed, structured, and calm."
                nextLabel="Review complete"
                color="#4ade80"
            />

            {/* ── CALM CLOSE ───────────────────────────────────────────── */}
            <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4, duration:0.4 }}
                style={{ background:'linear-gradient(135deg, rgba(168,85,247,0.1), rgba(74,222,128,0.06))', border:'1px solid rgba(168,85,247,0.2)', borderRadius:'1.25rem', padding:'1.5rem', textAlign:'center' }}>
                <div style={{ fontSize:'1rem', fontWeight:700, color:'white', marginBottom:'0.4rem' }}>
                    You just reviewed your portfolio calmly. 🧘
                </div>
                <div style={{ fontSize:'0.82rem', color:'rgba(255,255,255,0.48)', lineHeight:1.65, maxWidth:420, margin:'0 auto 1.1rem' }}>
                    Most investors never do this. Reviewing before pressure arrives — not during it — is what separates strategic investors from emotional ones.
                </div>
                <div style={{ display:'flex', gap:'0.75rem', justifyContent:'center', flexWrap:'wrap' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:'0.4rem', fontSize:'0.78rem', color:'#4ade80', fontWeight:600 }}>
                        <CheckCircle2 size={14}/> Positions reviewed
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:'0.4rem', fontSize:'0.78rem', color:'#a855f7', fontWeight:600 }}>
                        <Eye size={14}/> Holdings understood
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:'0.4rem', fontSize:'0.78rem', color:'#fbbf24', fontWeight:600 }}>
                        <ArrowRight size={14}/> No panic. Stay the course.
                    </div>
                </div>
            </motion.div>
        </div>
    );
}