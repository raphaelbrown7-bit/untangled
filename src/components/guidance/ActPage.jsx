import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import CompactWaveChart from '@/components/CompactWaveChart';
import ProGate from '@/components/ProGate';

const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';

/* ─── PINE SILHOUETTE CLIP-PATH ──────────────────────────────────────────── */
const PINE_CLIP = `polygon(
  0% 100%, 0% 60%, 1% 50%, 2% 60%, 2.5% 40%, 3% 55%, 3.5% 35%, 4% 55%,
  4.5% 45%, 5% 60%, 5.5% 48%, 6% 35%, 6.5% 50%, 7% 38%, 7.5% 55%,
  8% 42%, 8.5% 30%, 9% 45%, 9.5% 55%, 10% 35%, 10.5% 50%, 11% 38%,
  11.5% 55%, 12% 44%, 12.5% 32%, 13% 48%, 13.5% 60%, 14% 40%,
  14.5% 52%, 15% 36%, 15.5% 50%, 16% 42%, 16.5% 28%, 17% 44%,
  17.5% 58%, 18% 38%, 18.5% 52%, 19% 34%, 19.5% 50%, 20% 42%,
  20.5% 60%, 21% 46%, 21.5% 32%, 22% 50%, 22.5% 38%, 23% 55%,
  23.5% 44%, 24% 30%, 24.5% 48%, 25% 60%, 25.5% 40%, 26% 54%,
  26.5% 36%, 27% 52%, 27.5% 44%, 28% 28%, 28.5% 46%, 29% 58%,
  29.5% 38%, 30% 52%, 30.5% 40%, 31% 56%, 31.5% 44%, 32% 30%,
  32.5% 48%, 33% 60%, 33.5% 38%, 34% 52%, 34.5% 36%, 35% 50%,
  35.5% 44%, 36% 28%, 36.5% 46%, 37% 58%, 37.5% 40%, 38% 54%,
  38.5% 36%, 39% 52%, 39.5% 44%, 40% 60%, 40.5% 46%, 41% 32%,
  41.5% 50%, 42% 38%, 42.5% 55%, 43% 44%, 43.5% 30%, 44% 48%,
  44.5% 60%, 45% 40%, 45.5% 54%, 46% 34%, 46.5% 50%, 47% 42%,
  47.5% 28%, 48% 46%, 48.5% 58%, 49% 38%, 49.5% 52%, 50% 36%,
  50.5% 50%, 51% 44%, 51.5% 30%, 52% 48%, 52.5% 60%, 53% 40%,
  53.5% 54%, 54% 36%, 54.5% 50%, 55% 44%, 55.5% 28%, 56% 46%,
  56.5% 58%, 57% 38%, 57.5% 54%, 58% 36%, 58.5% 52%, 59% 40%,
  59.5% 60%, 60% 46%, 60.5% 32%, 61% 50%, 61.5% 38%, 62% 55%,
  62.5% 44%, 63% 28%, 63.5% 46%, 64% 60%, 64.5% 40%, 65% 54%,
  65.5% 34%, 66% 50%, 66.5% 44%, 67% 28%, 67.5% 46%, 68% 58%,
  68.5% 38%, 69% 52%, 69.5% 36%, 70% 50%, 70.5% 44%, 71% 30%,
  71.5% 48%, 72% 60%, 72.5% 40%, 73% 54%, 73.5% 36%, 74% 52%,
  74.5% 42%, 75% 28%, 75.5% 46%, 76% 58%, 76.5% 38%, 77% 54%,
  77.5% 34%, 78% 52%, 78.5% 44%, 79% 60%, 79.5% 46%, 80% 32%,
  80.5% 50%, 81% 38%, 81.5% 55%, 82% 44%, 82.5% 30%, 83% 48%,
  83.5% 60%, 84% 40%, 84.5% 54%, 85% 36%, 85.5% 50%, 86% 42%,
  86.5% 28%, 87% 46%, 87.5% 58%, 88% 38%, 88.5% 52%, 89% 36%,
  89.5% 50%, 90% 44%, 90.5% 30%, 91% 48%, 91.5% 60%, 92% 40%,
  92.5% 54%, 93% 34%, 93.5% 50%, 94% 44%, 94.5% 28%, 95% 46%,
  95.5% 58%, 96% 38%, 96.5% 54%, 97% 36%, 97.5% 52%, 98% 42%,
  98.5% 60%, 99% 46%, 99.5% 35%, 100% 60%, 100% 100%
)`;

/* ─── Hero Mountain Background ───────────────────────────────────────────── */
function HeroBg() {
    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
            {/* L1 Sky */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(180deg,#050010 0%,#0f0228 30%,#1a0540 55%,#240a58 75%,#2e1068 100%)' }} />

            {/* L2 Stars */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
                {[[12,4],[45,8],[89,3],[132,14],[178,6],[220,18],[265,4],[310,11],[358,7],[402,15],
                  [448,3],[492,19],[538,8],[582,5],[628,16],[672,10],[718,2],[762,13],[808,6],[852,19],
                  [895,8],[28,22],[74,26],[118,31],[165,28],[212,24],[258,35],[304,21],[350,33],[396,27],
                  [442,38],[488,29],[534,42],[580,36],[626,24],[672,40],[718,32],[764,26],[810,44],[856,30]
                ].map(([x, y], i) => (
                    <div key={i} style={{
                        position: 'absolute', left: x, top: y,
                        width: i % 5 === 0 ? 2 : 1, height: i % 5 === 0 ? 2 : 1,
                        borderRadius: '50%', background: 'white',
                        opacity: 0.5 + (i % 5) * 0.1,
                        boxShadow: i % 5 === 0 ? '0 0 3px rgba(255,255,255,0.9)' : 'none',
                    }} />
                ))}
            </div>

            {/* L3 Moon */}
            <div style={{
                position: 'absolute', top: '8%', right: '28%', zIndex: 3,
                width: 90, height: 90,
                background: 'radial-gradient(circle at 40% 40%,#fffde0 0%,#ffcc80 15%,#ff85a1 35%,#c050e0 55%,#6020a0 70%,transparent 85%)',
                borderRadius: '50%', filter: 'blur(3px)',
                boxShadow: '0 0 40px 15px rgba(200,80,220,0.4),0 0 80px 30px rgba(150,30,180,0.2)',
                pointerEvents: 'none',
            }} />

            {/* L4 Back mountains */}
            <div style={{
                position: 'absolute', inset: 0, zIndex: 4,
                background: '#0e0220',
                clipPath: 'polygon(0% 100%,0% 58%,6% 50%,14% 55%,22% 44%,30% 50%,38% 40%,46% 48%,54% 36%,62% 44%,70% 38%,78% 46%,86% 40%,94% 48%,100% 44%,100% 100%)',
                filter: 'blur(2.5px)', opacity: 0.95,
            }} />

            {/* L5 Mid mountains */}
            <div style={{
                position: 'absolute', inset: 0, zIndex: 5,
                background: 'linear-gradient(180deg,#351080 0%,#1a0545 60%,#0e0228 100%)',
                clipPath: 'polygon(0% 100%,0% 65%,8% 57%,18% 63%,28% 52%,38% 60%,48% 48%,58% 56%,68% 46%,78% 54%,88% 48%,96% 55%,100% 52%,100% 100%)',
                filter: 'blur(0.8px)',
            }} />

            {/* L6 Front mountains */}
            <div style={{
                position: 'absolute', inset: 0, zIndex: 6,
                background: 'linear-gradient(180deg,#4a18a0 0%,#28086a 50%,#150430 100%)',
                clipPath: 'polygon(0% 100%,0% 72%,10% 65%,20% 70%,32% 60%,44% 68%,54% 58%,65% 65%,75% 56%,85% 62%,94% 58%,100% 63%,100% 100%)',
            }} />

            {/* L7 Ground bloom */}
            <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: '45%', zIndex: 7,
                background: 'radial-gradient(ellipse 85% 50% at 48% 100%,rgba(160,50,210,0.5) 0%,rgba(100,20,160,0.25) 40%,transparent 70%)',
                pointerEvents: 'none',
            }} />

            {/* L8 Pine silhouettes */}
            <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: '32%', zIndex: 8,
                background: '#080115',
                clipPath: PINE_CLIP,
            }} />

            {/* L9 Mist bands */}
            <div style={{ position: 'absolute', top: '52%', left: 0, right: 0, height: 12, zIndex: 9, background: 'linear-gradient(90deg,transparent,rgba(180,100,240,0.08),rgba(200,120,255,0.12),rgba(180,100,240,0.08),transparent)', filter: 'blur(6px)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', top: '65%', left: 0, right: 0, height: 8, zIndex: 9, background: 'linear-gradient(90deg,transparent,rgba(180,100,240,0.06),rgba(200,120,255,0.1),rgba(180,100,240,0.06),transparent)', filter: 'blur(6px)', opacity: 0.6, pointerEvents: 'none' }} />
        </div>
    );
}

/* ─── Remember Banner Background ─────────────────────────────────────────── */
function RememberBg() {
    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(180deg,#020008 0%,#080118 40%,#100328 70%,#180640 100%)' }} />
            <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: '#0e0220', clipPath: 'polygon(0% 100%,0% 58%,6% 50%,14% 55%,22% 44%,30% 50%,38% 40%,46% 48%,54% 36%,62% 44%,70% 38%,78% 46%,86% 40%,94% 48%,100% 44%,100% 100%)', opacity: 0.6 }} />
            <div style={{ position: 'absolute', inset: 0, zIndex: 3, background: '#1e0848', clipPath: 'polygon(0% 100%,0% 65%,8% 57%,18% 63%,28% 52%,38% 60%,48% 48%,58% 56%,68% 46%,78% 54%,88% 48%,96% 55%,100% 52%,100% 100%)', opacity: 0.7 }} />
            <div style={{ position: 'absolute', inset: 0, zIndex: 4, background: '#2a0e5e', clipPath: 'polygon(0% 100%,0% 72%,10% 65%,20% 70%,32% 60%,44% 68%,54% 58%,65% 65%,75% 56%,85% 62%,94% 58%,100% 63%,100% 100%)', opacity: 0.8 }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '32%', zIndex: 5, background: '#040010', clipPath: PINE_CLIP, opacity: 0.9 }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', zIndex: 6, background: 'radial-gradient(ellipse 70% 40% at 45% 100%,rgba(130,30,190,0.4) 0%,rgba(80,10,140,0.2) 50%,transparent 70%)', pointerEvents: 'none' }} />
            {/* Moon subtle */}
            <div style={{ position: 'absolute', top: '5%', right: '20%', zIndex: 7, width: 60, height: 60, background: 'radial-gradient(circle,#e8c0ff 0%,#c060e0 30%,#6020a0 60%,transparent 80%)', borderRadius: '50%', filter: 'blur(5px)', opacity: 0.4, pointerEvents: 'none' }} />
            {/* Light path at mountain base */}
            <div style={{ position: 'absolute', bottom: '28%', left: '35%', width: '30%', height: 8, zIndex: 8, background: 'radial-gradient(ellipse,rgba(220,150,255,0.3) 0%,transparent 70%)', filter: 'blur(4px)', pointerEvents: 'none' }} />
        </div>
    );
}

/* ─── Calm Ring ───────────────────────────────────────────────────────────── */
function CalmRing() {
    return (
        <div style={{ position: 'relative', width: 110, height: 110, flexShrink: 0 }}>
            <svg viewBox="0 0 110 110" width={110} height={110} style={{ position: 'absolute', inset: 0 }}>
                <circle cx={55} cy={55} r={48} fill="none" stroke="rgba(80,30,160,0.4)" strokeWidth={8} />
                <circle cx={55} cy={55} r={40} fill="none" stroke="rgba(120,60,200,0.6)" strokeWidth={4} strokeLinecap="round" />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                <span style={{ fontSize: 22, fontWeight: 900, color: '#ffffff', lineHeight: 1, textShadow: '0 0 24px rgba(160,80,255,0.8)' }}>CALM</span>
                <span style={{ fontSize: 10, color: '#9ca3af', textAlign: 'center', marginTop: 2 }}>Strategic Mode</span>
            </div>
        </div>
    );
}

/* ─── SVG Icons (outlined line-art) ─────────────────────────────────────── */
function IconClipboard({ color }) {
    return (
        <svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}>
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
            <rect x="9" y="3" width="6" height="4" rx="1"/>
            <line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="12" y2="16"/>
        </svg>
    );
}
function IconLock({ color }) {
    return (
        <svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}>
            <rect x="5" y="11" width="14" height="10" rx="2"/>
            <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
        </svg>
    );
}
function IconWave({ color }) {
    return (
        <svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}>
            <path d="M2 12s2-4 5-4 5 8 10 8 5-4 5-4"/>
            <polyline points="18 8 22 12 18 16"/>
        </svg>
    );
}
function IconShieldMinus({ color }) {
    return (
        <svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <line x1="9" y1="12" x2="15" y2="12"/>
        </svg>
    );
}
function IconDollar({ color }) {
    return (
        <svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}>
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 6v12M8 10h6a2 2 0 0 1 0 4H8a2 2 0 0 0 0 4h8"/>
        </svg>
    );
}
function IconTarget({ color }) {
    return (
        <svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}>
            <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
        </svg>
    );
}
function IconBrain({ color }) {
    return (
        <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 10px ${color}b0)` }}>
            <path d="M9.5 2a2.5 2.5 0 0 1 5 0v.5a4 4 0 0 1 4 4 3.5 3.5 0 0 1 0 7 4 4 0 0 1-4 4h-.5V22h-1v-4.5H12a4 4 0 0 1-4-4 3.5 3.5 0 0 1 0-7 4 4 0 0 1 4-4V2z"/>
        </svg>
    );
}
function IconLightning({ color }) {
    return (
        <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${color})` }}>
            <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
        </svg>
    );
}
function IconScales({ color }) {
    return (
        <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 8px ${color})` }}>
            <path d="M12 3v18M8 7l-4 8a4 4 0 0 0 8 0L8 7zM16 7l-4 8a4 4 0 0 0 8 0L16 7z"/>
            <line x1="3" y1="21" x2="21" y2="21"/>
        </svg>
    );
}
function IconShield({ color }) {
    return (
        <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${color})` }}>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
    );
}
function IconEye({ color }) {
    return (
        <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${color})` }}>
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
        </svg>
    );
}

/* ─── Section container ───────────────────────────────────────────────────── */
function SectionCard({ children, style = {} }) {
    return (
        <div style={{ background: 'rgba(10,10,20,0.55)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: 14, marginBottom: 14, ...style }}>
            {children}
        </div>
    );
}

/* ─── Data ───────────────────────────────────────────────────────────────── */
const CHECKLIST = [
    { text: 'Did you follow your plan?',                checked: true },
    { text: 'Are you reacting emotionally?',            checked: true },
    { text: 'Is this a structured decision?',           checked: true },
    { text: 'Does this align with the current wave?',   checked: true },
    { text: 'Are you protecting capital?',              checked: false },
];

const PLAYBOOKS = [
    { icon: IconClipboard, color: '#10b981', title: 'Buy Zone Checklist',      body: 'Identify strong buy conditions.' },
    { icon: IconLock,      color: '#f59e0b', title: 'Profit Protection',       body: 'Lock profits. Protect gains.' },
    { icon: IconWave,      color: '#8b5cf6', title: 'Wave Transition Signals', body: 'Know when waves shift.' },
    { icon: IconShieldMinus, color: '#3b82f6', title: 'Risk Reduction Strategy', body: 'Reduce risk. Increase survival.' },
    { icon: IconDollar,    color: '#10b981', title: 'Stablecoin Parking',      body: 'Park smart. Protect value.' },
    { icon: IconTarget,    color: '#8b5cf6', title: 'Re-Entry Planning',       body: 'Plan re-entry with structure.' },
];

/* ─── Execution Mode Data ─────────────────────────────────────────────────── */
const EXECUTION_MODES = [
    {
        id: 'accumulation',
        label: 'Accumulation Mode',
        color: '#e879f9',
        summary: 'Slowly build positions during uncertainty.',
        description: 'You are in a phase where the market has not yet committed. Prices may be low, sentiment is fearful, and opportunity is building quietly.',
        when: 'Wave 1 or early Wave 3 — after a significant correction or during a slow recovery.',
        actions: [
            'Set a fixed DCA schedule (weekly or biweekly)',
            'Focus on your highest-conviction assets only',
            'Do not chase pumps — buy the quiet moments',
            'Keep 20–30% in stable reserves',
        ],
        avoid: [
            'Overcommitting capital in a single entry',
            'Trying to time the exact bottom',
            'Buying projects you haven\'t researched',
        ],
    },
    {
        id: 'protection',
        label: 'Protection Mode',
        color: '#22d3ee',
        summary: 'Preserve capital when emotions rise.',
        description: 'The market is moving fast or is uncertain. Your job is not to grow — it is to protect what you have built. Capital preservation is the priority.',
        when: 'Wave 4 corrections, high volatility periods, or when you feel strong emotional pressure to act.',
        actions: [
            'Move a portion of profits into stablecoins',
            'Review your stop-loss levels and honor them',
            'Do not open new positions — only manage existing ones',
            'Use the pre-action checklist before any decision',
        ],
        avoid: [
            'Panic selling at local lows',
            'Adding to losing positions',
            'Making decisions based on social media',
        ],
    },
    {
        id: 'rotation',
        label: 'Rotation Mode',
        color: '#a78bfa',
        summary: 'Shift profits strategically, not emotionally.',
        description: 'You are taking gains from one sector and moving them into another with more forward momentum. This is strategic, not reactive.',
        when: 'Late Wave 3 or Wave 5 — when one asset has significantly outperformed and a new narrative is strengthening.',
        actions: [
            'Identify which of your assets has reached your profit target',
            'Research the next narrative gaining institutional attention',
            'Rotate gradually (25–50% at a time), not all at once',
            'Document your reason for rotation in your journal',
        ],
        avoid: [
            'Chasing performance — rotating into what already pumped',
            'Rotating based on social media hype',
            'Moving 100% of a position at once',
        ],
    },
];

/* ─── MAIN ───────────────────────────────────────────────────────────────── */
export default function ActPage({ marketData, profitPlans = [] }) {
    const [checked, setChecked] = useState(() => Object.fromEntries(CHECKLIST.map((c, i) => [i, c.checked])));
    const toggle = (i) => setChecked(p => ({ ...p, [i]: !p[i] }));
    const [activeMode, setActiveMode] = useState(null);
    const navigate = useNavigate();

    const hasNoPlans = profitPlans.length === 0;

    return (
        <ProGate feature="The Act section">
        <div style={{ fontFamily: ff, color: 'white', paddingBottom: 'calc(100px + env(safe-area-inset-bottom))' }}>

            {/* ── Empty State ── */}
            {hasNoPlans && (
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    style={{ maxWidth: 900, margin: '0 auto 20px', padding: '0 clamp(16px,3vw,24px)' }}
                >
                    <div style={{ background: 'rgba(10,10,20,0.6)', backdropFilter: 'blur(8px)', border: '1px solid rgba(139,92,246,0.22)', borderRadius: 14, padding: '28px 24px', textAlign: 'center' }}>
                        <div style={{ fontSize: 32, marginBottom: 12 }}>📋</div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: 'white', marginBottom: 6 }}>
                            You haven't built your first plan yet.
                        </div>
                        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 20, lineHeight: 1.6 }}>
                            Lesson 7 walks you through building a simple, structured plan before you act.
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => navigate('/ProDashboard#learn')}
                            style={{ padding: '10px 22px', borderRadius: 10, background: 'linear-gradient(135deg,#7c3aed,#5b21b6)', border: 'none', color: 'white', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: ff }}
                        >
                            Start with Lesson 7 →
                        </motion.button>
                    </div>
                </motion.div>
            )}
            <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 clamp(16px,3vw,24px)' }}>

                {/* ══ SECTION 1: HERO (Compact) ════════════════════════════════ */}
                <div style={{ position: 'relative', minHeight: 240, borderRadius: 14, overflow: 'hidden', marginBottom: 14, border: '1px solid rgba(124,58,237,0.3)', background: 'rgba(10,10,20,0.55)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)' }}>
                    <div style={{ position: 'relative', zIndex: 10, padding: '16px 18px', paddingRight: 'max(18px, 140px)' }}>
                        {/* Greeting */}
                        <h2 style={{ fontSize: 20, fontWeight: 800, color: '#ffffff', margin: '0 0 3px', textShadow: '0 2px 16px rgba(0,0,0,0.6)', lineHeight: 1.1 }}>
                            Execute With Structure 👋
                        </h2>
                        <p style={{ fontSize: 12, color: '#9ca3af', margin: '0 0 10px' }}>
                            Emotion-free execution starts here.
                        </p>
                        {/* State & Actions */}
                        <div style={{ display: 'inline-block', fontSize: 9, fontWeight: 700, letterSpacing: '1.2px', color: '#a78bfa', background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.5)', padding: '4px 10px', borderRadius: 18, marginBottom: 8 }}>
                            WAVE 2 · BALANCED
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#d1d5db', marginBottom: 10 }}>The goal is alignment,<br/>not speed.</div>
                        {/* Button */}
                        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => navigate('/ProDashboard#review')} style={{ padding: '10px 16px', borderRadius: 10, background: 'linear-gradient(135deg,#7c3aed 0%,#9333ea 100%)', color: 'white', fontSize: 12, fontWeight: 600, border: 'none', cursor: 'pointer', boxShadow: '0 4px 16px rgba(124,58,237,0.4)', fontFamily: ff }}>
                            Review Plan →
                        </motion.button>
                    </div>
                    {/* Status badge — compact */}
                    <div style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                        <div style={{ width: 70, height: 70, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg width={70} height={70} viewBox="0 0 70 70" style={{ position: 'absolute', inset: 0 }}>
                                <circle cx={35} cy={35} r={30} fill="none" stroke="rgba(16,185,129,0.3)" strokeWidth={5} />
                                <circle cx={35} cy={35} r={25} fill="none" stroke="#10b981" strokeWidth={3} strokeLinecap="round" />
                            </svg>
                            <div style={{ fontSize: 14, fontWeight: 900, color: '#10b981', textShadow: '0 0 12px rgba(16,185,129,0.6)' }}>✓</div>
                        </div>
                        <span style={{ fontSize: 10, color: '#10b981', fontWeight: 600, whiteSpace: 'nowrap' }}>Ready</span>
                    </div>
                </div>

                {/* ══ SECTION 2: MARKET CONDITIONS (Compact) ═══════════════════ */}
                <SectionCard>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                        <div>
                            <div style={{ fontSize: 14, fontWeight: 700, color: 'white', marginBottom: 2 }}>Market Conditions</div>
                            <div style={{ fontSize: 11, color: '#9ca3af' }}>Choose your stance.</div>
                        </div>
                        <CompactWaveChart height={40} width={80} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
                        {/* Aggressive */}
                        <div style={{ borderRadius: 12, padding: '14px 12px', background: '#0f0a18', border: '1px solid #1e1e2e', minHeight: 140, position: 'relative' }}>
                            <IconLightning color="#ef4444" />
                            <div style={{ fontSize: 14, fontWeight: 700, color: 'white', marginTop: 8, marginBottom: 6 }}>Aggressive</div>
                            {['High momentum', 'High risk', 'Stay sharp.'].map(l => <div key={l} style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.7 }}>{l}</div>)}
                        </div>
                        {/* Balanced — ACTIVE */}
                        <div style={{ borderRadius: 12, padding: '14px 12px', background: '#16093a', border: '2px solid #7c3aed', minHeight: 140, position: 'relative', boxShadow: '0 0 24px rgba(124,58,237,0.35),inset 0 0 20px rgba(124,58,237,0.08)' }}>
                            <IconScales color="#8b5cf6" />
                            <div style={{ fontSize: 14, fontWeight: 700, color: 'white', marginTop: 8, marginBottom: 6 }}>Balanced</div>
                            {['Smart opportunities', 'Act with structure,', 'not urgency.'].map(l => <div key={l} style={{ fontSize: 12, color: '#9ca3af', lineHeight: 1.7 }}>{l}</div>)}
                            <div style={{ position: 'absolute', bottom: 10, right: 10, width: 20, height: 20, background: '#10b981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: 'white', fontWeight: 700 }}>✓</div>
                        </div>
                        {/* Defensive */}
                        <div style={{ borderRadius: 12, padding: '14px 12px', background: '#0f0a18', border: '1px solid #1e1e2e', minHeight: 140, position: 'relative' }}>
                            <IconShield color="#3b82f6" />
                            <div style={{ fontSize: 14, fontWeight: 700, color: 'white', marginTop: 8, marginBottom: 6 }}>Defensive</div>
                            {['Protect capital', 'Minimize risk', 'Stay patient.'].map(l => <div key={l} style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.7 }}>{l}</div>)}
                        </div>
                        {/* Observe */}
                        <div style={{ borderRadius: 12, padding: '14px 12px', background: '#0f0a18', border: '1px solid #1e1e2e', minHeight: 140, position: 'relative' }}>
                            <IconEye color="#14b8a6" />
                            <div style={{ fontSize: 14, fontWeight: 700, color: 'white', marginTop: 8, marginBottom: 6 }}>Observe</div>
                            {['Low clarity', 'No strong setup', 'Wait for signals.'].map(l => <div key={l} style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.7 }}>{l}</div>)}
                        </div>
                    </div>
                </SectionCard>

                {/* ══ SECTION 3: EXECUTION MODES (Compact) ═══════════════════ */}
                <SectionCard>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                        <div>
                            <div style={{ fontSize: 14, fontWeight: 700, color: 'white', marginBottom: 2 }}>Execution Modes</div>
                            <div style={{ fontSize: 11, color: '#9ca3af' }}>Pick a strategy.</div>
                        </div>
                        <CompactWaveChart height={40} width={80} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: activeMode ? 16 : 0 }}>

                        {/* Accumulation */}
                        {(() => {
                            const mode = EXECUTION_MODES[0];
                            const isActive = activeMode === mode.id;
                            return (
                                <motion.div whileHover={{ y: -3 }} onClick={() => setActiveMode(isActive ? null : mode.id)}
                                    style={{ borderRadius: 14, overflow: 'hidden', background: '#0f0a18', border: isActive ? `2px solid ${mode.color}` : '1px solid #1e1e2e', cursor: 'pointer', boxShadow: isActive ? `0 0 24px ${mode.color}30` : 'none', transition: 'border 0.2s, box-shadow 0.2s' }}>
                                    <div style={{ height: 140, position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg,#0d0525 0%,#200855 50%,#350e80 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '45%', background: '#0d0525', clipPath: 'polygon(0% 100%,0% 60%,15% 45%,30% 55%,45% 35%,60% 50%,75% 38%,90% 52%,100% 42%,100% 100%)' }} />
                                        <svg width={60} height={60} viewBox="0 0 60 60" fill="none" style={{ position: 'relative', zIndex: 2, filter: 'drop-shadow(0 0 8px #e879f9) drop-shadow(0 0 16px #c026d3)' }}>
                                            <path d="M10 48 Q20 30 30 20 Q38 12 50 10" stroke="#e879f9" strokeWidth={3} strokeLinecap="round" fill="none"/>
                                            <polyline points="42,8 52,10 50,20" stroke="#e879f9" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                                        </svg>
                                        {isActive && <div style={{ position: 'absolute', top: 10, right: 10, width: 20, height: 20, background: mode.color, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: 'white', fontWeight: 700 }}>✓</div>}
                                    </div>
                                    <div style={{ padding: 14 }}>
                                        <div style={{ fontSize: 15, fontWeight: 700, color: isActive ? mode.color : 'white', marginBottom: 4 }}>Accumulation Mode</div>
                                        <div style={{ fontSize: 12, color: '#9ca3af', lineHeight: 1.5 }}>Slowly build positions during uncertainty.</div>
                                        <div style={{ textAlign: 'right', color: isActive ? mode.color : '#4b5563', fontSize: 14, marginTop: 4, fontWeight: isActive ? 700 : 400 }}>{isActive ? '▲ Selected' : '→ Select'}</div>
                                    </div>
                                </motion.div>
                            );
                        })()}

                        {/* Protection */}
                        {(() => {
                            const mode = EXECUTION_MODES[1];
                            const isActive = activeMode === mode.id;
                            return (
                                <motion.div whileHover={{ y: -3 }} onClick={() => setActiveMode(isActive ? null : mode.id)}
                                    style={{ borderRadius: 14, overflow: 'hidden', background: '#0f0a18', border: isActive ? `2px solid ${mode.color}` : '1px solid #1e1e2e', cursor: 'pointer', boxShadow: isActive ? `0 0 24px ${mode.color}30` : 'none', transition: 'border 0.2s, box-shadow 0.2s' }}>
                                    <div style={{ height: 140, position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg,#020d18 0%,#061c38 50%,#0d2d55 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.2 }} viewBox="0 0 120 140">
                                            <line x1="60" y1="70" x2="10" y2="30" stroke="#22d3ee" strokeWidth={0.8}/>
                                            <line x1="60" y1="70" x2="110" y2="30" stroke="#22d3ee" strokeWidth={0.8}/>
                                            <line x1="60" y1="70" x2="60" y2="10" stroke="#22d3ee" strokeWidth={0.8}/>
                                            <line x1="60" y1="70" x2="10" y2="110" stroke="#22d3ee" strokeWidth={0.8}/>
                                            <line x1="60" y1="70" x2="110" y2="110" stroke="#22d3ee" strokeWidth={0.8}/>
                                        </svg>
                                        <svg width={64} height={70} viewBox="0 0 64 70" fill="none" style={{ filter: 'drop-shadow(0 0 12px #22d3ee) drop-shadow(0 0 24px rgba(34,211,238,0.4))', position: 'relative', zIndex: 2 }}>
                                            <polygon points="32,2 60,18 60,52 32,68 4,52 4,18" stroke="#22d3ee" strokeWidth={2} fill="rgba(34,211,238,0.05)"/>
                                            <polygon points="32,10 52,22 52,48 32,60 12,48 12,22" stroke="#67e8f9" strokeWidth={1.5} fill="none"/>
                                            <path d="M32 20 L44 30 L44 44 L32 50 L20 44 L20 30 Z" fill="#22d3ee" opacity={0.8}/>
                                            <path d="M26 34 L30 38 L38 28" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                                        </svg>
                                        {isActive && <div style={{ position: 'absolute', top: 10, right: 10, width: 20, height: 20, background: mode.color, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: 'white', fontWeight: 700 }}>✓</div>}
                                    </div>
                                    <div style={{ padding: 14 }}>
                                        <div style={{ fontSize: 15, fontWeight: 700, color: isActive ? mode.color : 'white', marginBottom: 4 }}>Protection Mode</div>
                                        <div style={{ fontSize: 12, color: '#9ca3af', lineHeight: 1.5 }}>Preserve capital when emotions rise.</div>
                                        <div style={{ textAlign: 'right', color: isActive ? mode.color : '#4b5563', fontSize: 14, marginTop: 4, fontWeight: isActive ? 700 : 400 }}>{isActive ? '▲ Selected' : '→ Select'}</div>
                                    </div>
                                </motion.div>
                            );
                        })()}

                        {/* Rotation */}
                        {(() => {
                            const mode = EXECUTION_MODES[2];
                            const isActive = activeMode === mode.id;
                            return (
                                <motion.div whileHover={{ y: -3 }} onClick={() => setActiveMode(isActive ? null : mode.id)}
                                    style={{ borderRadius: 14, overflow: 'hidden', background: '#0f0a18', border: isActive ? `2px solid ${mode.color}` : '1px solid #1e1e2e', cursor: 'pointer', boxShadow: isActive ? `0 0 24px ${mode.color}30` : 'none', transition: 'border 0.2s, box-shadow 0.2s' }}>
                                    <div style={{ height: 140, position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg,#0d0525 0%,#1a0848 50%,#280d68 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        {[[20,15],[90,25],[50,10],[75,40],[30,35],[100,15],[10,45],[65,8],[40,50],[85,55]].map(([x,y],i)=>(
                                            <div key={i} style={{ position:'absolute', left:x, top:y, width:1.5, height:1.5, borderRadius:'50%', background:'white', opacity:0.4+i*0.04 }} />
                                        ))}
                                        <svg width={64} height={64} viewBox="0 0 64 64" fill="none" style={{ filter: 'drop-shadow(0 0 10px #8b5cf6) drop-shadow(0 0 20px rgba(139,92,246,0.5))', position: 'relative', zIndex: 2 }}>
                                            <defs>
                                                <linearGradient id="rot_grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                                    <stop offset="0%" stopColor="#a78bfa"/>
                                                    <stop offset="100%" stopColor="#c084fc"/>
                                                </linearGradient>
                                            </defs>
                                            <path d="M14 32 A18 18 0 0 1 50 32" stroke="url(#rot_grad)" strokeWidth={3} strokeLinecap="round" fill="none"/>
                                            <polyline points="46,24 52,32 44,36" stroke="#c084fc" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                                            <path d="M50 32 A18 18 0 0 1 14 32" stroke="url(#rot_grad)" strokeWidth={3} strokeLinecap="round" fill="none"/>
                                            <polyline points="18,40 12,32 20,28" stroke="#a78bfa" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                                        </svg>
                                        {isActive && <div style={{ position: 'absolute', top: 10, right: 10, width: 20, height: 20, background: mode.color, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: 'white', fontWeight: 700 }}>✓</div>}
                                    </div>
                                    <div style={{ padding: 14 }}>
                                        <div style={{ fontSize: 15, fontWeight: 700, color: isActive ? mode.color : 'white', marginBottom: 4 }}>Rotation Mode</div>
                                        <div style={{ fontSize: 12, color: '#9ca3af', lineHeight: 1.5 }}>Shift profits strategically, not emotionally.</div>
                                        <div style={{ textAlign: 'right', color: isActive ? mode.color : '#4b5563', fontSize: 14, marginTop: 4, fontWeight: isActive ? 700 : 400 }}>{isActive ? '▲ Selected' : '→ Select'}</div>
                                    </div>
                                </motion.div>
                            );
                        })()}
                    </div>

                    {/* ── Mode Detail Panel ── */}
                    {activeMode && (() => {
                        const mode = EXECUTION_MODES.find(m => m.id === activeMode);
                        return (
                            <motion.div
                                key={activeMode}
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.2 }}
                                style={{ borderRadius: 14, background: '#0a0a16', border: `1px solid ${mode.color}30`, padding: '18px 20px' }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: mode.color, boxShadow: `0 0 10px ${mode.color}` }} />
                                    <div style={{ fontSize: 15, fontWeight: 700, color: mode.color }}>{mode.label}</div>
                                </div>
                                <p style={{ fontSize: 13, color: '#d1d5db', lineHeight: 1.75, margin: '0 0 12px' }}>{mode.description}</p>
                                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: '#6b7280', textTransform: 'uppercase', marginBottom: 6 }}>⏱ When to use</div>
                                <p style={{ fontSize: 13, color: '#9ca3af', lineHeight: 1.6, margin: '0 0 16px', fontStyle: 'italic' }}>{mode.when}</p>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                                    <div>
                                        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: '#10b981', textTransform: 'uppercase', marginBottom: 8 }}>✓ Actions</div>
                                        {mode.actions.map((a, i) => (
                                            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
                                                <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#10b981', flexShrink: 0, marginTop: 1 }}>✓</div>
                                                <span style={{ fontSize: 12, color: '#d1d5db', lineHeight: 1.5 }}>{a}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: '#ef4444', textTransform: 'uppercase', marginBottom: 8 }}>✕ Avoid</div>
                                        {mode.avoid.map((a, i) => (
                                            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
                                                <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#ef4444', flexShrink: 0, marginTop: 1 }}>✕</div>
                                                <span style={{ fontSize: 12, color: '#9ca3af', lineHeight: 1.5 }}>{a}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })()}
                </SectionCard>

                {/* ══ SECTION 4: ACTION PLAYBOOKS (Compact) ════════════════════ */}
                <SectionCard>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                        <div>
                            <div style={{ fontSize: 14, fontWeight: 700, color: 'white', marginBottom: 2 }}>Action Playbooks</div>
                            <div style={{ fontSize: 11, color: '#9ca3af' }}>Proven frameworks.</div>
                        </div>
                        <CompactWaveChart height={40} width={80} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
                        {PLAYBOOKS.map((p, i) => {
                            const Icon = p.icon;
                            return (
                                <motion.div key={i} whileHover={{ y: -2 }} style={{ background: '#0f0a18', border: '1px solid #1e1e2e', borderRadius: 12, padding: 14, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', cursor: 'pointer' }}>
                                    <div style={{ marginBottom: 8 }}><Icon color={p.color} /></div>
                                    <div style={{ fontSize: 13, fontWeight: 700, color: 'white', marginBottom: 4 }}>{p.title}</div>
                                    <div style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.5 }}>{p.body}</div>
                                </motion.div>
                            );
                        })}
                    </div>
                </SectionCard>

                {/* ══ SECTION 5: CHECKLIST & DISCIPLINE (Compact 2-col) ════════ */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 2fr', gap: 12, marginBottom: 14 }}>

                    {/* LEFT — Checklist */}
                    <div style={{ background: 'rgba(10,10,20,0.55)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 12 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: 'white', marginBottom: 3 }}>Before Acting</div>
                        <div style={{ fontSize: 10, color: '#9ca3af', marginBottom: 10 }}>Pre-action checks.</div>
                        {CHECKLIST.map((item, i) => (
                            <motion.div key={i} whileTap={{ scale: 0.99 }} onClick={() => toggle(i)}
                                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', borderBottom: i < CHECKLIST.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', cursor: 'pointer' }}>
                                {checked[i] ? (
                                    <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: 'white', flexShrink: 0 }}>✓</div>
                                ) : (
                                    <div style={{ width: 22, height: 22, borderRadius: '50%', border: '2px solid #374151', background: 'transparent', flexShrink: 0 }} />
                                )}
                                <span style={{ fontSize: 14, color: checked[i] ? '#6b7280' : 'white', textDecoration: checked[i] ? 'line-through' : 'none', transition: 'all 0.2s', lineHeight: 1.4 }}>{item.text}</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* RIGHT — Emotional Control */}
                    <div style={{ background: 'rgba(10,10,20,0.55)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 12 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: 'white', marginBottom: 3 }}>Emotional Control</div>
                        <div style={{ fontSize: 10, color: '#9ca3af', marginBottom: 10 }}>Master your mind.</div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>

                            {/* Card 1 — Protect Your Mind */}
                            <div style={{ borderRadius: 12, overflow: 'hidden', background: '#111120', border: '1px solid #1e1e2e' }}>
                                <div style={{ height: 90, position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg,#1a0848,#2d1068)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <IconBrain color="#a78bfa" />
                                    {/* Mini mountains bottom */}
                                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%', background: '#0d0525', clipPath: 'polygon(0% 100%,0% 50%,25% 30%,50% 50%,75% 25%,100% 45%,100% 100%)' }} />
                                </div>
                                <div style={{ padding: 10 }}>
                                    <div style={{ fontSize: 13, fontWeight: 700, color: 'white', marginBottom: 4, lineHeight: 1.3 }}>Protect Your Mind First</div>
                                    <div style={{ fontSize: 11, color: '#6b7280', lineHeight: 1.4 }}>The market tests emotions before wallets.</div>
                                </div>
                            </div>

                            {/* Card 2 — Boredom */}
                            <div style={{ borderRadius: 12, overflow: 'hidden', background: '#111120', border: '1px solid #1e1e2e' }}>
                                <div style={{ height: 90, position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg,#080014,#150535)' }}>
                                    {/* Spotlight */}
                                    <div style={{ position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)', width: 50, height: 50, background: 'radial-gradient(circle,rgba(255,255,255,0.15) 0%,transparent 70%)', borderRadius: '50%' }} />
                                    {/* Figure silhouette */}
                                    <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', width: 5, height: 12, background: '#4a2080', borderRadius: 2 }} />
                                    {/* Ground glow */}
                                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 20, background: 'rgba(180,80,220,0.2)', filter: 'blur(4px)' }} />
                                </div>
                                <div style={{ padding: 10 }}>
                                    <div style={{ fontSize: 13, fontWeight: 700, color: 'white', marginBottom: 4, lineHeight: 1.3 }}>Boredom Creates Mistakes</div>
                                    <div style={{ fontSize: 11, color: '#6b7280', lineHeight: 1.4 }}>Most people lose money forcing action.</div>
                                </div>
                            </div>

                            {/* Card 3 — Structure */}
                            <div style={{ borderRadius: 12, overflow: 'hidden', background: '#111120', border: '1px solid #1e1e2e' }}>
                                <div style={{ height: 90, position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg,#0a0520,#1a0848)' }}>
                                    {/* Moon glow top-right */}
                                    <div style={{ position: 'absolute', top: 4, right: 8, width: 20, height: 20, background: 'radial-gradient(circle,rgba(180,100,220,0.5),transparent 70%)', borderRadius: '50%', filter: 'blur(3px)' }} />
                                    {/* Hill */}
                                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: '#0d0525', clipPath: 'ellipse(55% 100% at 50% 100%)' }} />
                                    {/* Tower */}
                                    <div style={{ position: 'absolute', bottom: '30%', left: '50%', transform: 'translateX(-50%)', width: 14, height: 28, background: '#1a0848', borderRadius: 2 }} />
                                    {/* Turrets */}
                                    <div style={{ position: 'absolute', bottom: 'calc(30% + 26px)', left: 'calc(50% - 7px)', width: 5, height: 8, background: '#1a0848' }} />
                                    <div style={{ position: 'absolute', bottom: 'calc(30% + 26px)', left: 'calc(50% + 2px)', width: 5, height: 8, background: '#1a0848' }} />
                                </div>
                                <div style={{ padding: 10 }}>
                                    <div style={{ fontSize: 13, fontWeight: 700, color: 'white', marginBottom: 4, lineHeight: 1.3 }}>Structure Beats Speed</div>
                                    <div style={{ fontSize: 11, color: '#6b7280', lineHeight: 1.4 }}>Consistency compounds more than hype.</div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* ══ SECTION 6: NEXT STEP — LINK TO REVIEW ════════════════════ */}
                <SectionCard style={{ marginBottom: 10 }}>
                    <motion.div whileHover={{ x: 1 }} onClick={() => navigate('/ProDashboard#review')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                        <div>
                            <div style={{ fontSize: 13, fontWeight: 700, color: 'white', marginBottom: 2 }}>Next: Review</div>
                            <div style={{ fontSize: 10, color: '#9ca3af' }}>Reflect on your execution and improve.</div>
                        </div>
                        <span style={{ fontSize: 18, flexShrink: 0 }}>📊</span>
                    </motion.div>
                </SectionCard>

                {/* ══ SECTION 7: REMEMBER BANNER (Compact) ═════════════════════ */}
                <div style={{ position: 'relative', minHeight: 120, borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(124,58,237,0.25)', marginBottom: 0, background: 'rgba(10,10,20,0.55)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)', padding: '14px 16px' }}>
                    <div style={{ fontSize: 9, fontWeight: 600, color: '#8b5cf6', letterSpacing: '1.2px', marginBottom: 6 }}>✦ REMEMBER</div>
                    <h2 style={{ fontSize: 16, fontWeight: 700, color: '#ffffff', lineHeight: 1.4, margin: '0 0 4px', textShadow: '0 2px 14px rgba(120,50,220,0.25)' }}>
                        Speed is a liability.
                    </h2>
                    <p style={{ fontSize: 10, color: '#9ca3af', margin: 0, lineHeight: 1.4 }}>Consistency compounds more than hype ever will.</p>
                </div>

            </div>
        </div>
        </ProGate>
    );
}