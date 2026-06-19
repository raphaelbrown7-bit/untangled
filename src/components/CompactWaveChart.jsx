import { useEffect, useRef, useState } from 'react';

// Static wave shape: 5-wave Elliott cycle, "you are here" near end of W2 / early W3
// X positions for each wave peak/trough (0–100 range, normalized)
const WAVE_NODES = [
    { x: 0,   y: 0.75 }, // start baseline
    { x: 0.18, y: 0.15 }, // W1 peak
    { x: 0.32, y: 0.55 }, // W2 trough  ← "you were here"
    { x: 0.55, y: 0.08 }, // W3 peak    ← heading here
    { x: 0.68, y: 0.38 }, // W4 trough
    { x: 0.82, y: 0.18 }, // W5 peak
    { x: 1.0,  y: 0.65 }, // end
];

// Current position: exactly between W2 trough and W3 peak
const CURRENT_T = 0.425; // 0=start, 1=end of path

function lerp(a, b, t) { return a + (b - a) * t; }

// Catmull-Rom spline through nodes → SVG path string
function buildPath(nodes, w, h) {
    const pts = nodes.map(n => ({ x: n.x * w, y: n.y * h }));
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[Math.max(i - 1, 0)];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[Math.min(i + 2, pts.length - 1)];
        const cp1x = p1.x + (p2.x - p0.x) / 6;
        const cp1y = p1.y + (p2.y - p0.y) / 6;
        const cp2x = p2.x - (p3.x - p1.x) / 6;
        const cp2y = p2.y - (p3.y - p1.y) / 6;
        d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }
    return d;
}

// Get XY at a given t (0–1) by sampling the nodes linearly between segments
function getPointAtT(nodes, t, w, h) {
    const totalSegs = nodes.length - 1;
    const scaled = t * totalSegs;
    const seg = Math.min(Math.floor(scaled), totalSegs - 1);
    const segT = scaled - seg;
    const a = nodes[seg];
    const b = nodes[seg + 1];
    return {
        x: lerp(a.x, b.x, segT) * w,
        y: lerp(a.y, b.y, segT) * h,
    };
}

export default function CompactWaveChart({ height = 50, width = 120 }) {
    const [pulse, setPulse] = useState(0);
    const [ringPulse, setRingPulse] = useState(0);
    const animRef = useRef(null);
    const startRef = useRef(null);

    useEffect(() => {
        const animate = (ts) => {
            if (!startRef.current) startRef.current = ts;
            const elapsed = (ts - startRef.current) / 1000;
            // Dot vibration: fast oscillation
            setPulse(Math.sin(elapsed * 10) * 0.6 + Math.sin(elapsed * 6.5) * 0.4);
            // Ring pulse: slower breathe
            setRingPulse((Math.sin(elapsed * 2.2) + 1) / 2); // 0–1
            animRef.current = requestAnimationFrame(animate);
        };
        animRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animRef.current);
    }, []);

    const dotPos = getPointAtT(WAVE_NODES, CURRENT_T, width, height);
    const dotX = dotPos.x + pulse * 0.9;
    const dotY = dotPos.y + pulse * 0.5;

    // Ring animation
    const ringRadius = 5 + ringPulse * 7;
    const ringOpacity = 0.7 - ringPulse * 0.6;

    const pathD = buildPath(WAVE_NODES, width, height);

    return (
        <div style={{ position: 'relative', width, height: height + 18, flexShrink: 0 }}>
            {/* Live label */}
            <div style={{
                position: 'absolute', top: 0, right: 0,
                display: 'flex', alignItems: 'center', gap: 4,
                fontSize: 9, fontWeight: 700, color: '#f59e0b',
                letterSpacing: '0.08em',
            }}>
                <div style={{
                    width: 5, height: 5, borderRadius: '50%',
                    background: '#f59e0b',
                    boxShadow: `0 0 ${4 + ringPulse * 6}px rgba(245,158,11,0.9)`,
                    flexShrink: 0,
                }} />
                LIVE · W2→W3
            </div>

            <svg
                width={width}
                height={height}
                viewBox={`0 0 ${width} ${height}`}
                style={{ marginTop: 16, overflow: 'visible' }}
            >
                <defs>
                    <linearGradient id="cwGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%"   stopColor="#6d28d9" stopOpacity="0.4" />
                        <stop offset="35%"  stopColor="#8b5cf6" stopOpacity="0.7" />
                        {/* Brighten at current position (W3 entry) */}
                        <stop offset="39%"  stopColor="#f59e0b" stopOpacity="1"   />
                        <stop offset="55%"  stopColor="#10b981" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#4ade80" stopOpacity="0.3" />
                    </linearGradient>
                    <filter id="cwGlow">
                        <feGaussianBlur stdDeviation="2.5" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <filter id="dotGlow">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Wave path — past (dimmer) */}
                <path
                    d={pathD}
                    fill="none"
                    stroke="rgba(139,92,246,0.25)"
                    strokeWidth="1"
                    strokeLinecap="round"
                />

                {/* Wave path — full with gradient */}
                <path
                    d={pathD}
                    fill="none"
                    stroke="url(#cwGrad)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    filter="url(#cwGlow)"
                />

                {/* Wave node labels */}
                {[
                    { node: WAVE_NODES[1], label: '1' },
                    { node: WAVE_NODES[2], label: '2' },
                    { node: WAVE_NODES[3], label: '3' },
                    { node: WAVE_NODES[4], label: '4' },
                    { node: WAVE_NODES[5], label: '5' },
                ].map(({ node, label }) => (
                    <text
                        key={label}
                        x={node.x * width}
                        y={node.y * height + (node.y < 0.4 ? -5 : 8)}
                        textAnchor="middle"
                        fontSize="7"
                        fontWeight="700"
                        fill={label === '3' ? '#10b981' : 'rgba(255,255,255,0.3)'}
                    >
                        {label}
                    </text>
                ))}

                {/* Outer pulsating ring */}
                <circle
                    cx={dotX}
                    cy={dotY}
                    r={ringRadius}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="1"
                    opacity={ringOpacity}
                />

                {/* Mid ring */}
                <circle
                    cx={dotX}
                    cy={dotY}
                    r={ringRadius * 0.55}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="1.2"
                    opacity={ringOpacity * 0.6}
                />

                {/* Live dot */}
                <circle
                    cx={dotX}
                    cy={dotY}
                    r={3.5}
                    fill="#f59e0b"
                    filter="url(#dotGlow)"
                />
                <circle
                    cx={dotX}
                    cy={dotY}
                    r={1.8}
                    fill="white"
                    opacity={0.9}
                />
            </svg>
        </div>
    );
}