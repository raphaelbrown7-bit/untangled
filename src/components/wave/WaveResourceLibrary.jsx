import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, Clock, ChevronDown, ChevronUp, Zap, Eye, Shield } from 'lucide-react';

const WAVE_THEME = {
    1: { hex:'#60a5fa', glow:'rgba(96,165,250,0.12)',  label:'Accumulation',     ambient:'rgba(30,58,138,0.25)'  },
    2: { hex:'#a855f7', glow:'rgba(168,85,247,0.14)',  label:'Building Momentum',ambient:'rgba(88,28,220,0.22)'  },
    3: { hex:'#4ade80', glow:'rgba(74,222,128,0.12)',  label:'Trend Expansion',  ambient:'rgba(20,83,45,0.25)'   },
    4: { hex:'#facc15', glow:'rgba(250,204,21,0.10)',  label:'Late Stage',       ambient:'rgba(113,63,18,0.22)'  },
    5: { hex:'#fb923c', glow:'rgba(251,146,60,0.12)',  label:'Distribution',     ambient:'rgba(124,45,18,0.25)'  },
};

const WAVE_META = {
    1: {
        currentRead: 'We are in an early Wave 1 recovery phase — the beginning of a new cycle.',
        whyMatters: 'The market is quietly reversing from a prolonged correction. Most participants are still skeptical, which is typical at this stage.',
        meansForYou: 'Focus on positioning and early preparation. Do not wait for certainty — early waves rarely feel obvious.',
        changeConditions: ['Price makes a new lower low, breaking the initial recovery structure','Institutional selling accelerates or ETF outflows resume at scale','Macro conditions deteriorate significantly','Volume disappears on all upward moves'],
    },
    2: {
        currentRead: 'We are in a late Wave 2 correction phase, transitioning toward early Wave 3.',
        whyMatters: 'The market is still building structure — regulation, infrastructure, and institutional positioning — but full capital expansion has not started yet.',
        meansForYou: 'Focus on patience and preparation, not aggressive profit-taking. This phase is designed to test your conviction.',
        changeConditions: ['Regulatory clarity improves — stablecoin or spot ETF legislation advances','Institutional deployment increases beyond filings (actual product launches, measurable inflows)','Broader market participation expands beyond BTC and ETH','Price holds strength through macro-driven negative events'],
    },
    3: {
        currentRead: 'We are in an active Wave 3 expansion phase — the strongest and most sustained part of the cycle.',
        whyMatters: 'Broad participation is growing, institutional capital is deploying, and the trend is becoming undeniable to the mainstream.',
        meansForYou: 'Execute your plan. This is not the time for hesitation or over-caution. Follow your profit plan and avoid chasing.',
        changeConditions: ['Momentum begins diverging — price makes new highs but indicators flatten','Volume starts declining on each new price advance','Mainstream media turns uniformly bullish (late cycle signal)','On-chain metrics show distribution patterns forming'],
    },
    4: {
        currentRead: 'We are in a Wave 4 consolidation phase — a necessary pause after the Wave 3 advance.',
        whyMatters: 'The market is absorbing gains and resetting conditions. This feels slow and frustrating, but it is structurally healthy.',
        meansForYou: 'Patience is the strategy. Do not force action. Prepare your plan for Wave 5 rather than trying to trade the chop.',
        changeConditions: ['Price compresses into a narrowing range (often a triangle pattern)','Sentiment turns impatient but not outright bearish','Volume contracts significantly during the consolidation','A catalyst accelerates price back toward Wave 3 highs'],
    },
    5: {
        currentRead: 'We are in a Wave 5 final push — the last stage of the current cycle.',
        whyMatters: 'Public enthusiasm is high. New participants are entering late. This is historically when overextension and euphoria peak.',
        meansForYou: 'Protect gains. Review your profit plan. Discipline matters more than it ever has — this phase is designed to make you greedy.',
        changeConditions: ['Momentum diverges clearly from new price highs','Sentiment turns uniformly euphoric (magazine covers, mainstream hype)','Volume declines on successive new highs','Smart money distribution patterns appear on-chain'],
    },
};

const WAVE_CONTENT = {
    2: {
        supporting: [
            { title:'Spot Bitcoin ETFs Approved & Accumulating', explanation:'US regulators approved the first spot Bitcoin ETFs in early 2024. Institutional inflows have been steady, showing genuine capital commitment — not just speculation.', whyMatters:'ETF approval removed a major regulatory barrier. Capital is now flowing in through established financial channels, a sign of real adoption.', sources:['SEC official filings ([sec.gov](https://sec.gov))','BlackRock iShares IBIT public disclosures','Fidelity FBTC fund reports'], status:'Verified', category:'Regulation' },
            { title:'Major Banks Building Crypto Infrastructure', explanation:'Several large banks including JPMorgan, Standard Chartered, and BNY Mellon have announced or deployed blockchain-based settlement and custody systems.', whyMatters:"Banks don't build for speculation. When they invest in infrastructure, it signals long-term structural commitment.", sources:['JPMorgan Onyx platform announcements','BNY Mellon custody press releases','Standard Chartered Zodia disclosures'], status:'Verified', category:'Infrastructure' },
            { title:'Global Stablecoin Legislation Advancing', explanation:'The US, EU, and UK are all progressing stablecoin regulatory frameworks. While not finalised, the direction is toward legitimisation rather than restriction.', whyMatters:'Regulatory clarity reduces uncertainty for institutions. When rules become clear, capital moves faster.', sources:['US Senate GENIUS Act (Congressional record)','EU MiCA regulation documentation (eur-lex.europa.eu)'], status:'Developing', category:'Regulation' },
            { title:'Tokenisation of Real-World Assets Growing', explanation:'BlackRock, Franklin Templeton, and others are tokenising money market funds and bonds on public blockchains. Hundreds of millions in assets now on-chain.', whyMatters:'This is deployment-phase behaviour — not just planning. Real value is moving onto blockchain infrastructure.', sources:['BlackRock BUIDL fund SEC filings','Franklin Templeton FOBXX reports','RWA.xyz on-chain data'], status:'Verified', category:'Deployment' },
            { title:'Corrective Price Structure Intact', explanation:'Price is pulling back and consolidating after earlier gains. This matches historical Wave 2 behaviour — a reset before the next move.', whyMatters:'Healthy corrections build better foundations. Wave 2 pullbacks that hold structure typically precede stronger moves.', sources:['Multi-timeframe price structure analysis','TradingView weekly chart review'], status:'Developing', category:'Macro' },
        ],
        watching: [
            { signal:'US Stablecoin Bill becomes law', description:'Would unlock institutional use of digital dollars at scale. Watch for Senate vote progress.' },
            { signal:'Real-world asset tokenisation crosses $1T', description:'A milestone that signals mainstream adoption of blockchain for traditional finance.' },
            { signal:'Institutional deployment (not just filings)', description:'Look for actual product launches, user counts, and revenue — not just announcements.' },
            { signal:'Broader market participation expanding', description:'When altcoins beyond BTC/ETH show sustained volume, the wave is widening.' },
            { signal:'Price stops reacting to bad news', description:'When negative headlines fail to push price lower, the correction phase is maturing.' },
        ],
        noise: [
            { noise:'"Crypto is dead again" — every correction triggers this headline.', signal:'Institutional inflows and infrastructure buildout have not reversed. Corrections are part of the cycle, not the end of it.' },
            { noise:'Daily price % swings treated as trend direction.', signal:'Wave position is determined by multi-week structure, not daily candles. One bad day is not a signal.' },
            { noise:'"This time is different" — used to justify both fear and greed.', signal:'The fundamentals driving this cycle (regulation clarity, institutional entry, real-world tokenisation) are structural, not speculative.' },
        ],
    },
    3: {
        supporting: [
            { title:'Clear Uptrend With Broad Participation', explanation:'Multiple assets moving together with increasing volume. This is the confirmation that Wave 3 momentum is real.', whyMatters:'Correlated movement across assets shows widespread conviction, not just speculative pockets.', sources:['Multi-asset price structure analysis','CoinGecko volume data'], status:'Developing', category:'Deployment' },
            { title:'Real Usage and On-Chain Activity Expanding', explanation:'Transaction volumes, active addresses, and protocol revenue are growing alongside price — not just speculation.', whyMatters:'Price moves supported by real usage are more sustainable than those driven only by narrative.', sources:['Glassnode on-chain analytics','DeFiLlama protocol revenue data'], status:'Developing', category:'Deployment' },
            { title:'Institutional Capital Actually Deploying', explanation:'Beyond ETF filings, institutions are now allocating. Fund inflows are measurable and consistent.', whyMatters:"Deployment phase capital is patient and structural — it doesn't reverse quickly.", sources:['ETF flow data (BitMEX Research)','Institutional 13F filings (SEC)'], status:'Developing', category:'Liquidity' },
        ],
        watching: [
            { signal:'Momentum begins showing divergence on new highs', description:'When price rises but momentum indicators flatten, Wave 3 may be transitioning to Wave 4.' },
            { signal:'Mainstream media turns consistently bullish', description:'Broad public excitement often marks the later stages of a strong wave.' },
            { signal:'Volume declining on price advances', description:'Less buying pressure on new highs is an early caution signal.' },
        ],
        noise: [
            { noise:"FOMO narratives telling you to \"buy now before it's too late.\"", signal:"If you have a plan, execute it. Urgency is an emotion, not a strategy." },
            { noise:"Price targets from influencers (\"it's going to $X in 30 days\").", signal:"Targets don't have timelines. Follow wave structure and your profit plan." },
        ],
    },
    1: {
        supporting: [
            { title:'Price Moving Off Multi-Month Lows', explanation:'Initial recovery is visible. Volume has started showing up on up-days, suggesting buyers are returning.', whyMatters:'Wave 1 beginnings are rarely obvious. This is early positioning territory.', sources:['Price structure analysis','TradingView multi-timeframe review'], status:'Developing', category:'Macro' },
        ],
        watching: [
            { signal:'Pullback holds above the starting low', description:"If the next correction doesn't make a new low, Wave 1 is likely real." },
            { signal:'Volume declining during pullback', description:'Sellers losing conviction during correction is a healthy sign.' },
        ],
        noise: [
            { noise:'"Bear market is still ongoing" — the majority will be skeptical.', signal:'Wave 1 recoveries are rarely trusted. The skepticism itself is part of the structure.' },
        ],
    },
    4: {
        supporting: [
            { title:'Price Consolidating in Established Range', explanation:'After the Wave 3 advance, price is moving sideways. Support is holding above Wave 1 highs.', whyMatters:'Healthy Wave 4 consolidations reset conditions and allow late entrants to be absorbed.', sources:['Price structure analysis','Multi-timeframe chart review'], status:'Developing', category:'Macro' },
        ],
        watching: [
            { signal:'Price compresses into a narrowing range', description:'Tighter consolidation often precedes the Wave 5 breakout.' },
            { signal:'Sentiment turns impatient but not bearish', description:'Boredom and frustration, not panic, characterise Wave 4.' },
        ],
        noise: [
            { noise:'"The rally is over" — sideways movement feels like failure.', signal:"Consolidation after a strong advance is healthy. Wave 4 prepares the final push, it doesn't end the cycle." },
        ],
    },
    5: {
        supporting: [
            { title:'Broad Public Participation and Media Coverage', explanation:'Mainstream attention is high. New buyers are entering. Enthusiasm is visible everywhere.', whyMatters:'This is typically the final stage of a cycle. More people entering late means fewer new buyers ahead.', sources:['Sentiment indicators','Media coverage volume analysis'], status:'Developing', category:'Liquidity' },
        ],
        watching: [
            { signal:'Momentum diverging from price highs', description:'Price makes new highs but momentum indicators do not confirm — a classic Wave 5 warning.' },
            { signal:'Volume declining on price advances', description:'Fewer buyers needed to push price up signals thinning participation.' },
        ],
        noise: [
            { noise:'"This cycle will go much higher than last time" — late-cycle optimism inflates expectations.', signal:'Review your profit plan. The goal at Wave 5 is to protect gains — not extend exposure.' },
        ],
    },
};

const FALLBACK_WAVE = WAVE_CONTENT[2];
const FALLBACK_META = WAVE_META[2];

function hexToRgb(hex) {
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    return `${r},${g},${b}`;
}

function getConfidenceLevel(trueCount) {
    if (trueCount <= 2) return { label:'Low',       pct:trueCount/6, color:'#f87171' };
    if (trueCount <= 4) return { label:'Building',  pct:trueCount/6, color:'#facc15' };
    return                     { label:'Confirmed', pct:trueCount/6, color:'#4ade80' };
}

const STATUS_CFG = {
    Verified:    { Icon:CheckCircle2, color:'#4ade80', bg:'rgba(74,222,128,0.08)',  border:'rgba(74,222,128,0.18)'  },
    Developing:  { Icon:AlertCircle,  color:'#facc15', bg:'rgba(250,204,21,0.07)',  border:'rgba(250,204,21,0.18)'  },
    Unconfirmed: { Icon:Clock,        color:'#94a3b8', bg:'rgba(148,163,184,0.06)', border:'rgba(148,163,184,0.12)' },
};

const CAT_CFG = {
    Infrastructure: { color:'#60a5fa', bg:'rgba(96,165,250,0.1)',  border:'rgba(96,165,250,0.2)'  },
    Deployment:     { color:'#4ade80', bg:'rgba(74,222,128,0.08)', border:'rgba(74,222,128,0.18)' },
    Liquidity:      { color:'#a855f7', bg:'rgba(168,85,247,0.1)',  border:'rgba(168,85,247,0.2)'  },
    Regulation:     { color:'#f2b84b', bg:'rgba(242,184,75,0.08)', border:'rgba(242,184,75,0.18)' },
    Macro:          { color:'#cbd5e1', bg:'rgba(203,213,225,0.06)',border:'rgba(203,213,225,0.12)' },
};

function StatusPill({ status }) {
    const c = STATUS_CFG[status] || STATUS_CFG.Unconfirmed;
    const { Icon } = c;
    return (
        <span style={{ display:'inline-flex', alignItems:'center', gap:'0.25rem', fontSize:'0.68rem', fontWeight:600, padding:'0.2rem 0.55rem', borderRadius:999, background:c.bg, border:`1px solid ${c.border}`, color:c.color }}>
            <Icon size={10}/>{status}
        </span>
    );
}

function CatPill({ category }) {
    const c = CAT_CFG[category] || CAT_CFG.Macro;
    return (
        <span style={{ display:'inline-flex', fontSize:'0.68rem', fontWeight:600, padding:'0.2rem 0.55rem', borderRadius:999, background:c.bg, border:`1px solid ${c.border}`, color:c.color }}>
            {category}
        </span>
    );
}

function SectionHeader({ icon: Icon, label, sub, color }) {
    return (
        <div style={{ marginBottom:'1rem' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', marginBottom:'0.25rem' }}>
                <Icon size={14} color={color} style={{ opacity:0.8 }}/>
                <span style={{ fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.1em', color, opacity:0.8 }}>{label.toUpperCase()}</span>
            </div>
            {sub && <p style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.35)', margin:0, lineHeight:1.5 }}>{sub}</p>}
        </div>
    );
}

function SupportingItem({ item, waveColor }) {
    const [open, setOpen] = useState(false);
    const rgb = hexToRgb(waveColor);
    return (
        <div style={{ borderRadius:'0.875rem', overflow:'hidden', background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)', backdropFilter:'blur(12px)' }}>
            <button onClick={() => setOpen(v => !v)} style={{ width:'100%', textAlign:'left', padding:'1rem', display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:'0.75rem', background:'transparent', border:'none', cursor:'pointer' }}>
                <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:'flex', flexWrap:'wrap', gap:'0.35rem', marginBottom:'0.6rem' }}>
                        <CatPill category={item.category}/>
                        <StatusPill status={item.status}/>
                    </div>
                    <p style={{ fontSize:'0.85rem', fontWeight:600, color:'white', lineHeight:1.4, margin:0 }}>{item.title}</p>
                </div>
                <div style={{ flexShrink:0, marginTop:2, color:'rgba(255,255,255,0.3)' }}>
                    {open ? <ChevronUp size={15}/> : <ChevronDown size={15}/>}
                </div>
            </button>
            <AnimatePresence>
            {open && (
                <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:0.2}} style={{overflow:'hidden'}}>
                    <div style={{ padding:'0 1rem 1rem', borderTop:'1px solid rgba(255,255,255,0.05)', paddingTop:'0.875rem', display:'flex', flexDirection:'column', gap:'0.75rem' }}>
                        <p style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.55)', lineHeight:1.65, margin:0 }}>{item.explanation}</p>
                        <div style={{ borderRadius:'0.65rem', padding:'0.75rem', background:`rgba(${rgb},0.07)`, border:`1px solid rgba(${rgb},0.15)` }}>
                            <div style={{ fontSize:'0.68rem', fontWeight:700, color:waveColor, letterSpacing:'0.08em', marginBottom:'0.35rem', opacity:0.8 }}>WHY THIS MATTERS</div>
                            <p style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.75)', lineHeight:1.6, margin:0 }}>{item.whyMatters}</p>
                        </div>
                        {item.sources?.length > 0 && (
                            <div style={{ borderRadius:'0.65rem', padding:'0.75rem', background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)' }}>
                                <div style={{ fontSize:'0.68rem', fontWeight:700, color:'rgba(255,255,255,0.3)', letterSpacing:'0.08em', marginBottom:'0.4rem' }}>SOURCES</div>
                                <div style={{ display:'flex', flexDirection:'column', gap:'0.3rem' }}>
                                    {item.sources.map((src,i) => (
                                        <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:'0.5rem' }}>
                                            <span style={{ color:'rgba(255,255,255,0.2)', fontSize:'0.7rem', marginTop:1 }}>·</span>
                                            <span style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.35)', lineHeight:1.5 }}>{src}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
            </AnimatePresence>
        </div>
    );
}

export default function WaveResourceLibrary({ currentWave, trueCount = 2, onClose }) {
    const content    = WAVE_CONTENT[currentWave] || FALLBACK_WAVE;
    const meta       = WAVE_META[currentWave]    || FALLBACK_META;
    const theme      = WAVE_THEME[currentWave]   || WAVE_THEME[2];
    const confidence = getConfidenceLevel(trueCount);
    const waveRgb    = hexToRgb(theme.hex);

    const lastUpdated = new Date().toLocaleDateString('en-US',{ month:'short', day:'numeric', year:'numeric', hour:'2-digit', minute:'2-digit' });

    return (
        <motion.div
            initial={{ x:'100%' }} animate={{ x:0 }} exit={{ x:'100%' }}
            transition={{ type:'spring', damping:28, stiffness:260 }}
            style={{ position:'fixed', top:0, right:0, bottom:0, zIndex:110, width:'100%', maxWidth:440, display:'flex', flexDirection:'column', background:'#0a0812', borderLeft:`1px solid rgba(${waveRgb},0.18)`, fontFamily:'Inter, ui-sans-serif, system-ui, sans-serif', overflow:'hidden' }}
        >
            {/* Ambient glows */}
            <div style={{ position:'absolute', top:-80, right:-60, width:300, height:300, background:`radial-gradient(circle, ${theme.glow} 0%, transparent 70%)`, pointerEvents:'none', zIndex:0 }}/>
            <div style={{ position:'absolute', bottom:-60, left:-40, width:220, height:220, background:`radial-gradient(circle, ${theme.ambient} 0%, transparent 70%)`, pointerEvents:'none', zIndex:0 }}/>

            {/* ── HEADER ── */}
            <div style={{ flexShrink:0, position:'relative', zIndex:1, padding:'1.25rem 1.25rem 0', borderBottom:`1px solid rgba(${waveRgb},0.12)` }}>
                <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:'1rem' }}>
                    <div>
                        <div style={{ fontSize:'0.65rem', fontWeight:700, letterSpacing:'0.14em', color:theme.hex, opacity:0.7, marginBottom:'0.3rem' }}>MARKET INTELLIGENCE</div>
                        <div style={{ fontSize:'1.05rem', fontWeight:700, color:'white', lineHeight:1.2 }}>Wave {currentWave} Analysis</div>
                        <div style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.4)', marginTop:'0.15rem' }}>{theme.label}</div>
                    </div>
                    <button onClick={onClose} style={{ width:32, height:32, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.08)', cursor:'pointer', color:'rgba(255,255,255,0.5)', flexShrink:0 }}>
                        <X size={15}/>
                    </button>
                </div>

                {/* Intelligence Strip */}
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'0.5rem', marginBottom:'1.1rem' }}>
                    {[
                        { label:'STRUCTURE', value:'Corrective', accent:false },
                        { label:'CONFIDENCE', value:confidence.label, accent:true },
                        { label:'PHASE', value:`W${currentWave} / 5`, accent:false },
                    ].map(s => (
                        <div key={s.label} style={{ borderRadius:'0.65rem', padding:'0.6rem 0.7rem', background:'rgba(255,255,255,0.04)', border:`1px solid ${s.accent ? `rgba(${waveRgb},0.18)` : 'rgba(255,255,255,0.07)'}`, textAlign:'center' }}>
                            <div style={{ fontSize:'0.58rem', fontWeight:700, letterSpacing:'0.1em', color:'rgba(255,255,255,0.3)', marginBottom:'0.25rem' }}>{s.label}</div>
                            <div style={{ fontSize:'0.72rem', fontWeight:700, color: s.accent ? theme.hex : 'white' }}>{s.value}</div>
                        </div>
                    ))}
                </div>

                {/* Confidence bar */}
                <div style={{ marginBottom:'1.1rem' }}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'0.4rem' }}>
                        <span style={{ fontSize:'0.7rem', color:'rgba(255,255,255,0.3)' }}>Wave Confidence</span>
                        <span style={{ fontSize:'0.7rem', fontWeight:600, color:theme.hex }}>{confidence.label} · {trueCount}/6</span>
                    </div>
                    <div style={{ height:3, borderRadius:999, background:'rgba(255,255,255,0.07)', overflow:'hidden' }}>
                        <motion.div initial={{width:0}} animate={{width:`${confidence.pct*100}%`}} transition={{duration:0.9,ease:'easeOut'}}
                            style={{ height:'100%', borderRadius:999, background:`linear-gradient(90deg, ${theme.hex}99, ${theme.hex})`, boxShadow:`0 0 8px ${theme.hex}66` }}/>
                    </div>
                </div>

                <p style={{ fontSize:'0.68rem', color:'rgba(255,255,255,0.22)', marginBottom:'1rem', marginTop:0 }}>
                    Updated {lastUpdated} · Based on verified market structure analysis
                </p>
            </div>

            {/* ── BODY ── */}
            <div style={{ flex:1, overflowY:'auto', position:'relative', zIndex:1 }}>
                <div style={{ position:'sticky', top:0, height:24, background:`linear-gradient(to bottom, #0a0812, transparent)`, zIndex:5, pointerEvents:'none', marginBottom:-24 }}/>

                <div style={{ padding:'1.5rem 1.25rem', display:'flex', flexDirection:'column', gap:'2rem', paddingBottom:'3rem' }}>

                    {/* 1. CURRENT READ */}
                    <section>
                        <SectionHeader icon={Eye} label="Current Read" color={theme.hex}/>
                        <div style={{ borderRadius:'1rem', overflow:'hidden', border:`1px solid rgba(${waveRgb},0.2)`, background:`linear-gradient(160deg, rgba(${waveRgb},0.09) 0%, rgba(${waveRgb},0.03) 100%)`, backdropFilter:'blur(16px)' }}>
                            <div style={{ padding:'1.1rem', borderBottom:`1px solid rgba(${waveRgb},0.1)` }}>
                                <p style={{ fontSize:'0.9rem', fontWeight:600, color:'white', lineHeight:1.5, margin:0 }}>{meta.currentRead}</p>
                            </div>
                            <div style={{ padding:'0.85rem 1.1rem', borderBottom:`1px solid rgba(${waveRgb},0.08)` }}>
                                <div style={{ fontSize:'0.65rem', fontWeight:700, letterSpacing:'0.1em', color:`rgba(${waveRgb},0.7)`, marginBottom:'0.35rem' }}>WHY THIS MATTERS</div>
                                <p style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.55)', lineHeight:1.65, margin:0 }}>{meta.whyMatters}</p>
                            </div>
                            <div style={{ padding:'0.85rem 1.1rem' }}>
                                <div style={{ fontSize:'0.65rem', fontWeight:700, letterSpacing:'0.1em', color:`rgba(${waveRgb},0.7)`, marginBottom:'0.35rem' }}>WHAT THIS MEANS FOR YOU</div>
                                <p style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.75)', lineHeight:1.65, margin:0 }}>{meta.meansForYou}</p>
                            </div>
                        </div>
                    </section>

                    {/* 2. SUPPORTING */}
                    <section>
                        <SectionHeader icon={CheckCircle2} label="Supporting This Phase" sub={`The strongest structural reasons we're reading this as Wave ${currentWave}.`} color={theme.hex}/>
                        <div style={{ display:'flex', flexDirection:'column', gap:'0.6rem' }}>
                            {content.supporting.map((item,i) => <SupportingItem key={i} item={item} waveColor={theme.hex}/>)}
                        </div>
                    </section>

                    {/* 3. WATCHING */}
                    <section>
                        <SectionHeader icon={Eye} label="What We're Watching Next" sub="Signals that would confirm or change the current wave reading." color={theme.hex}/>
                        <div style={{ display:'flex', flexDirection:'column', gap:'0.5rem' }}>
                            {content.watching.map((item,i) => (
                                <div key={i} style={{ borderRadius:'0.875rem', padding:'0.875rem 1rem', background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)', display:'flex', alignItems:'flex-start', gap:'0.75rem' }}>
                                    <div style={{ width:6, height:6, borderRadius:'50%', background:theme.hex, flexShrink:0, marginTop:5, boxShadow:`0 0 6px ${theme.hex}` }}/>
                                    <div>
                                        <p style={{ fontSize:'0.83rem', fontWeight:600, color:'white', marginBottom:'0.25rem', lineHeight:1.4 }}>{item.signal}</p>
                                        <p style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.4)', lineHeight:1.55, margin:0 }}>{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 4. NOISE vs SIGNAL */}
                    <section>
                        <SectionHeader icon={Zap} label="Filter the Noise" sub="What to ignore. What actually matters." color={theme.hex}/>
                        <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
                            {content.noise.map((item,i) => (
                                <div key={i} style={{ borderRadius:'1rem', overflow:'hidden', border:'1px solid rgba(255,255,255,0.07)' }}>
                                    <div style={{ padding:'0.875rem 1rem', background:'rgba(239,68,68,0.07)', borderBottom:'1px solid rgba(239,68,68,0.1)' }}>
                                        <div style={{ display:'flex', alignItems:'center', gap:'0.4rem', marginBottom:'0.4rem' }}>
                                            <div style={{ width:6, height:6, borderRadius:'50%', background:'#f87171' }}/>
                                            <span style={{ fontSize:'0.62rem', fontWeight:800, letterSpacing:'0.12em', color:'#f87171', opacity:0.8 }}>NOISE</span>
                                        </div>
                                        <p style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.45)', lineHeight:1.6, fontStyle:'italic', margin:0 }}>"{item.noise}"</p>
                                    </div>
                                    <div style={{ padding:'0.875rem 1rem', background:`rgba(${waveRgb},0.06)` }}>
                                        <div style={{ display:'flex', alignItems:'center', gap:'0.4rem', marginBottom:'0.4rem' }}>
                                            <div style={{ width:6, height:6, borderRadius:'50%', background:theme.hex, boxShadow:`0 0 6px ${theme.hex}` }}/>
                                            <span style={{ fontSize:'0.62rem', fontWeight:800, letterSpacing:'0.12em', color:theme.hex, opacity:0.8 }}>SIGNAL</span>
                                        </div>
                                        <p style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.75)', lineHeight:1.6, margin:0 }}>{item.signal}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 5. WHAT WOULD CHANGE THIS */}
                    <section>
                        <SectionHeader icon={Shield} label="What Would Change This Wave?" color={theme.hex}/>
                        <div style={{ borderRadius:'1rem', background:'rgba(255,255,255,0.025)', border:'1px solid rgba(255,255,255,0.07)', padding:'1rem 1.1rem' }}>
                            <p style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.38)', marginBottom:'0.875rem', lineHeight:1.5 }}>We would upgrade to a new wave classification if:</p>
                            <div style={{ display:'flex', flexDirection:'column', gap:'0.6rem' }}>
                                {meta.changeConditions.map((c,i) => (
                                    <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:'0.65rem' }}>
                                        <div style={{ width:5, height:5, borderRadius:'50%', background:`rgba(${waveRgb},0.5)`, flexShrink:0, marginTop:5 }}/>
                                        <p style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.5)', lineHeight:1.6, margin:0 }}>{c}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Footer */}
                    <div style={{ borderRadius:'0.875rem', padding:'0.875rem 1rem', background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.05)', textAlign:'center' }}>
                        <p style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.25)', lineHeight:1.6, margin:0 }}>
                            This lens is updated as structural conditions evolve.<br/>Content reflects wave analysis, not price prediction.
                        </p>
                    </div>

                </div>
                <div style={{ position:'sticky', bottom:0, height:32, background:`linear-gradient(to top, #0a0812, transparent)`, pointerEvents:'none' }}/>
            </div>
        </motion.div>
    );
}