import { useEffect, useRef } from 'react';

// ── Timing (ms) ───────────────────────────────────────────────────────────────
const T_HOLD       = 2000;   // dense bundle hold
const T_FORM       = 4000;   // bundle → braid
const T_UNWIND     = 7500;   // braid → open strands
const T_FINAL      = 9000;   // final settle
const T_FADE       = 9400;   // fade out
const TOTAL        = T_FADE;

// Text timing
const TEXT_FADE_IN  = 1500;
const TEXT_FULL_IN  = 2500;
const TEXT_FADE_OUT = 5500;
const TEXT_GONE     = 7000;

// ── Helpers ───────────────────────────────────────────────────────────────────
const eio    = (t) => t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2;
const eioOut = (t) => 1 - Math.pow(1-t,3);
const eioIn  = (t) => t*t*t;
const clamp  = (v,a,b) => Math.max(a,Math.min(b,v));
const norm   = (t,a,b) => clamp((t-a)/(b-a),0,1);
const lerp   = (a,b,t) => a+(b-a)*t;

// ── Strand setup ──────────────────────────────────────────────────────────────
const N = 9;

const BRAID_AMP  = 18;
const BRAID_FREQ = 3.5;

function braidY(s, xFrac) {
    const phase = (s / N) * Math.PI * 2;
    return BRAID_AMP * Math.sin(xFrac * Math.PI * 2 * BRAID_FREQ + phase);
}

function openY(s) {
    const span = 78;
    return lerp(-span/2, span/2, s/(N-1));
}

function bundleY(s, xFrac) {
    const phase = (s / N) * Math.PI * 2;
    return 6 * Math.sin(xFrac * Math.PI * 2 * 2.0 + phase);
}

function depthOrder(xFrac) {
    return Array.from({ length: N }, (_, i) => i)
        .sort((a,b) => Math.abs(braidY(a,xFrac)) - Math.abs(braidY(b,xFrac)));
}

function strandStagger(s) {
    return (s / (N-1)) * 0.24;
}

const COLORS = [
    'rgba(242,184,75,0.85)',
    'rgba(228,166,58,0.72)',
    'rgba(252,202,96,0.78)',
    'rgba(214,152,50,0.70)',
    'rgba(246,190,78,0.82)',
    'rgba(232,172,62,0.74)',
    'rgba(255,207,102,0.76)',
    'rgba(220,160,54,0.71)',
    'rgba(240,182,72,0.80)',
];
const WIDTHS = [4.2, 3.4, 3.8, 3.2, 4.0, 3.5, 3.3, 3.6, 3.9];

const SEGS = 120;

export default function UntanglingRopeTransition({ onComplete }) {
    const canvasRef = useRef(null);
    const animRef   = useRef(null);
    const startRef  = useRef(null);
    const textRef   = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const dpr = window.devicePixelRatio || 1;
        const W   = canvas.offsetWidth;
        const H   = canvas.offsetHeight;
        canvas.width  = W * dpr;
        canvas.height = H * dpr;
        ctx.scale(dpr, dpr);

        const cx      = W / 2;
        const cy      = H / 2;
        const halfLen = W * 0.34;

        const draw = (ts) => {
            if (!startRef.current) startRef.current = ts;
            const elapsed = ts - startRef.current;
            const done    = elapsed >= TOTAL;

            ctx.clearRect(0, 0, W, H);

            // ── Stage fractions ───────────────────────────────────────────────
            const formT     = eio(norm(elapsed, T_HOLD, T_FORM));
            const unwindRaw = norm(elapsed, T_FORM, T_UNWIND);
            const fadeT     = eio(norm(elapsed, T_FINAL, T_FADE));
            const opacity   = 1 - fadeT;

            // Rope length: tiny bundle → full rope as braid forms
            const lenScale = lerp(0.18, 1.0, eioOut(formT));
            const hl       = halfLen * lenScale;

            // Bundle backing opacity fades as braid forms
            const bundleOpacity = 1 - formT;

            // Alive tension pulse during bundle hold
            const tension = elapsed < T_HOLD
                ? Math.sin(elapsed * 0.004) * 1.5
                : 0;

            ctx.globalAlpha = opacity;

            // ── Solid bundle backing ──────────────────────────────────────────
            if (bundleOpacity > 0.01) {
                const bundleH = 26;
                for (let layer = 3; layer >= 0; layer--) {
                    const lh    = hl * (1 - layer * 0.07);
                    const lH    = (bundleH + tension) * (1 - layer * 0.12);
                    const alpha = (0.18 + layer * 0.12) * bundleOpacity;
                    ctx.globalAlpha = opacity * alpha;
                    ctx.beginPath();
                    ctx.roundRect(cx - lh, cy - lH, lh*2, lH*2, lH);
                    ctx.fillStyle = `rgba(232,174,65,1)`;
                    ctx.fill();
                }
                // Highlight ridge
                ctx.globalAlpha = opacity * 0.18 * bundleOpacity;
                ctx.beginPath();
                ctx.roundRect(cx - hl*0.88, cy - bundleH*0.28, hl*1.76, bundleH*0.22, bundleH*0.11);
                ctx.fillStyle = 'rgba(255,215,110,1)';
                ctx.fill();

                ctx.globalAlpha = opacity;
            }

            // ── Draw strands ──────────────────────────────────────────────────
            const strandAlpha = eioOut(formT);

            for (let seg = 0; seg < SEGS; seg++) {
                const x0f  = seg     / SEGS;
                const x1f  = (seg+1) / SEGS;
                const midF = (x0f+x1f) / 2;

                const distFromCenter = Math.abs(midF - 0.5) * 2;
                const segDelay       = distFromCenter * 0.28;
                const order          = depthOrder(midF);

                for (const s of order) {
                    const delay   = strandStagger(s) + segDelay;
                    const sUnwind = eio(clamp(unwindRaw - delay, 0, 1));

                    const x0 = cx - hl + x0f * hl * 2;
                    const x1 = cx - hl + x1f * hl * 2;

                    const bY0  = bundleY(s, x0f);
                    const bY1  = bundleY(s, x1f);
                    const brY0 = braidY(s, x0f);
                    const brY1 = braidY(s, x1f);
                    const oy   = openY(s);

                    // bundle → braid
                    const iy0 = lerp(bY0, brY0, formT);
                    const iy1 = lerp(bY1, brY1, formT);

                    // braid → open
                    const y0 = cy + lerp(iy0, oy, sUnwind) + tension * (1-formT);
                    const y1 = cy + lerp(iy1, oy, sUnwind) + tension * (1-formT);

                    ctx.globalAlpha = opacity * strandAlpha;
                    ctx.beginPath();
                    ctx.moveTo(x0, y0);
                    ctx.lineTo(x1, y1);
                    ctx.shadowBlur  = 0;
                    ctx.strokeStyle = COLORS[s];
                    ctx.lineWidth   = WIDTHS[s];
                    ctx.lineCap     = 'round';
                    ctx.stroke();
                }
            }

            ctx.globalAlpha = 1;
            ctx.shadowBlur  = 0;

            // ── Text overlay alpha ────────────────────────────────────────────
            const textAlpha =
                elapsed < TEXT_FADE_IN  ? 0 :
                elapsed < TEXT_FULL_IN  ? norm(elapsed, TEXT_FADE_IN, TEXT_FULL_IN) :
                elapsed < TEXT_FADE_OUT ? 1 :
                elapsed < TEXT_GONE     ? 1 - norm(elapsed, TEXT_FADE_OUT, TEXT_GONE) :
                0;

            if (textRef.current) {
                textRef.current.style.opacity = (textAlpha * 0.88).toFixed(3);
            }

            if (!done) {
                animRef.current = requestAnimationFrame(draw);
            } else {
                onComplete?.();
            }
        };

        animRef.current = requestAnimationFrame(draw);
        return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
    }, [onComplete]);

    const skip = () => {
        if (animRef.current) cancelAnimationFrame(animRef.current);
        onComplete?.();
    };

    return (
        <div
            onClick={skip}
            style={{
                position: 'fixed', inset: 0, zIndex: 9999,
                background: 'rgba(10,12,20,0.98)',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                gap: 32,
            }}
        >
            <canvas
                ref={canvasRef}
                style={{ width: '100%', maxWidth: 520, height: 200 }}
            />
            <p
                ref={textRef}
                style={{
                    opacity: 0,
                    color: '#EDE8DC',
                    fontSize: 15,
                    fontWeight: 400,
                    letterSpacing: '0.08em',
                    textAlign: 'center',
                    margin: 0,
                    padding: '0 24px',
                    fontFamily: 'inherit',
                    transition: 'none',
                    userSelect: 'none',
                    pointerEvents: 'none',
                    maxWidth: 420,
                    lineHeight: 1.6,
                }}
            >
                Untangling the noise…<br />so you can see clearly.
            </p>
        </div>
    );
}