/**
 * RopeTransition — Unified "Untangling Rope" animation component.
 *
 * Usage:
 *   <RopeTransition />                  — inline loader (replaces spinners)
 *   <RopeTransition fullscreen />       — full-screen overlay transition
 *   <RopeTransition fullscreen onComplete={fn} />  — auto-dismisses after 0.9s
 */
import { motion } from 'framer-motion';
import { useEffect, useState, useCallback } from 'react';

const STRANDS = [
    { id: 's1', knotted: 'M 0 148 C 100 148, 200 148, 280 150 C 340 152, 370 160, 390 155 C 410 150, 415 140, 400 138 C 385 136, 360 142, 370 152 C 380 162, 420 158, 500 152 C 580 146, 700 148 800 148', untangled: 'M 0 110 C 200 110, 400 110, 600 110 C 700 110 800 110 800 110', color: '#B8905A', width: 10 },
    { id: 's2', knotted: 'M 0 154 C 100 154, 195 152, 275 156 C 340 160, 375 168, 395 162 C 415 156, 418 145, 402 142 C 386 139, 358 146, 368 156 C 378 166, 422 162, 502 156 C 582 150, 700 154 800 154', untangled: 'M 0 126 C 200 126, 400 126, 600 126 C 700 126 800 126 800 126', color: '#A88550', width: 9 },
    { id: 's3', knotted: 'M 0 150 C 100 150, 198 150, 278 152 C 342 154, 372 162, 392 157 C 412 152, 416 142, 401 139 C 386 136, 359 143, 369 153 C 379 163, 421 160, 501 154 C 581 148, 700 151 800 151', untangled: 'M 0 142 C 200 142, 400 142, 600 142 C 700 142 800 142 800 142', color: '#9C7D5C', width: 8 },
    { id: 's4', knotted: 'M 0 146 C 100 146, 202 148, 282 149 C 345 150, 368 158, 388 153 C 408 148, 414 138, 399 136 C 384 134, 361 141, 371 151 C 381 161, 423 157, 503 151 C 583 145, 700 146 800 146', untangled: 'M 0 158 C 200 158, 400 158, 600 158 C 700 158 800 158 800 158', color: '#B8905A', width: 9 },
    { id: 's5', knotted: 'M 0 158 C 100 158, 196 156, 276 158 C 338 160, 371 170, 391 164 C 411 158, 416 147, 401 144 C 386 141, 359 148, 369 158 C 379 168, 421 165, 501 159 C 581 153, 700 157 800 157', untangled: 'M 0 174 C 200 174, 400 174, 600 174 C 700 174 800 174 800 174', color: '#A88550', width: 10 },
    { id: 's6', knotted: 'M 0 142 C 100 142, 204 144, 284 146 C 348 148, 373 156, 393 151 C 413 146, 417 136, 402 134 C 387 132, 360 139, 370 149 C 380 159, 422 155, 502 149 C 582 143, 700 142 800 142', untangled: 'M 0 190 C 200 190, 400 190, 600 190 C 700 190 800 190 800 190', color: '#9C7D5C', width: 8 },
];

// Compact 3-strand version for inline loaders
const MINI_STRANDS = [
    { id: 'm1', knotted: 'M 0 48 C 20 48, 40 48, 55 50 C 65 52, 70 58, 75 55 C 80 52, 81 46, 78 44 C 75 42, 69 45, 71 50 C 73 55, 80 53, 95 50 C 110 47, 130 48 150 48', untangled: 'M 0 36 C 50 36, 100 36, 150 36', color: '#B8905A', width: 4 },
    { id: 'm2', knotted: 'M 0 50 C 20 50, 40 50, 55 52 C 65 54, 70 60, 75 57 C 80 54, 81 48, 78 46 C 75 44, 69 47, 71 52 C 73 57, 80 55, 95 52 C 110 49, 130 50 150 50', untangled: 'M 0 50 C 50 50, 100 50, 150 50', color: '#9C7D5C', width: 3.5 },
    { id: 'm3', knotted: 'M 0 52 C 20 52, 40 52, 55 54 C 65 56, 70 62, 75 59 C 80 56, 81 50, 78 48 C 75 46, 69 49, 71 54 C 73 59, 80 57, 95 54 C 110 51, 130 52 150 52', untangled: 'M 0 64 C 50 64, 100 64, 150 64', color: '#A88550', width: 4 },
];

function RopeSVG({ phase, strands, viewBox, dur, delayMult }) {
    return (
        <svg viewBox={viewBox} className="w-full h-auto" style={{ overflow: 'visible' }}>
            <defs>
                <filter id="ropeGlow">
                    <feGaussianBlur stdDeviation="1.5" result="blur" />
                    <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
            </defs>
            {strands.map((strand, i) => {
                const d = phase === 'knotted' ? strand.knotted : strand.untangled;
                const t = { duration: dur, delay: i * delayMult, ease: [0.42, 0, 0.58, 1] };
                return (
                    <g key={strand.id}>
                        <motion.path d={strand.knotted} stroke="#000" strokeWidth={strand.width + 3} fill="none" strokeLinecap="round" opacity={0.2} animate={{ d }} transition={t} />
                        <motion.path d={strand.knotted} stroke={strand.color} strokeWidth={strand.width} fill="none" strokeLinecap="round" filter="url(#ropeGlow)" animate={{ d }} transition={t} />
                    </g>
                );
            })}
        </svg>
    );
}

export default function RopeTransition({ fullscreen = false, onComplete }) {
    const [phase, setPhase] = useState('knotted');
    const [visible, setVisible] = useState(true);

    const finish = useCallback(() => {
        if (!visible) return;
        setVisible(false);
        if (onComplete) setTimeout(onComplete, 180);
    }, [visible, onComplete]);

    useEffect(() => {
        const t1 = setTimeout(() => setPhase('untangled'), 50);
        const t2 = onComplete ? setTimeout(finish, 900) : null;
        return () => { clearTimeout(t1); if (t2) clearTimeout(t2); };
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    // ── Inline loader (replaces spinners) ──
    if (!fullscreen) {
        return (
            <div className="flex items-center justify-center py-8">
                <div className="w-32">
                    <RopeSVG phase={phase} strands={MINI_STRANDS} viewBox="0 0 150 100" dur={0.6} delayMult={0.04} />
                </div>
            </div>
        );
    }

    // ── Full-screen overlay ──
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: visible ? 1 : 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center cursor-pointer select-none"
            style={{ background: 'rgba(8,10,15,0.96)' }}
            onClick={finish}
        >
            <div className="w-full max-w-3xl px-8">
                <RopeSVG phase={phase} strands={STRANDS} viewBox="0 0 800 300" dur={0.5} delayMult={0.03} />
            </div>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.25 }}
                transition={{ delay: 0.3, duration: 0.2 }}
                className="absolute bottom-8 text-xs tracking-widest pointer-events-none"
                style={{ color: 'rgba(200,200,200,0.5)' }}
            >
                TAP TO SKIP
            </motion.p>
        </motion.div>
    );
}