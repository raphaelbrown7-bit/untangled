import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function UntangleTransition({ onComplete }) {
    const [showText, setShowText] = useState(false);

    useEffect(() => {
        // Show text at 50s (before animation completes)
        const textTimer = setTimeout(() => setShowText(true), 50000);
        
        // Complete transition at 60s
        const completeTimer = setTimeout(() => {
            onComplete();
        }, 60000);

        return () => {
            clearTimeout(textTimer);
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    // Braided rope - 3 interweaving strands per "rope"
    const createBraidedStrands = () => {
        const baseStrands = [
            { y: 49, color: "#d4a574", shadowColor: "#8b6f47" },
            { y: 50, color: "#c9985a", shadowColor: "#8b6f47" },
            { y: 51, color: "#b8936d", shadowColor: "#8b6f47" },
        ];
        
        return baseStrands.map((base, idx) => ({
            id: idx + 1,
            // Braided tangled path - interweaving pattern
            tangledPath: `M 20 ${base.y} Q 28 ${base.y + (idx - 1) * 8}, 32 ${base.y} Q 36 ${base.y - (idx - 1) * 8}, 40 ${base.y} Q 44 ${base.y + (idx - 1) * 8}, 48 ${base.y} Q 52 ${base.y - (idx - 1) * 8}, 56 ${base.y} Q 60 ${base.y + (idx - 1) * 8}, 64 ${base.y} Q 68 ${base.y - (idx - 1) * 8}, 72 ${base.y} Q 76 ${base.y + (idx - 1) * 8}, 80 ${base.y}`,
            // Untangled path - parallel lines
            untangledPath: `M 20 ${base.y} L 80 ${base.y}`,
            color: base.color,
            shadowColor: base.shadowColor,
            delay: idx * 0.3,
            duration: 60.0
        }));
    };
    
    const strands = createBraidedStrands();

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[200] flex items-center justify-center"
            style={{
                background: 'radial-gradient(ellipse at center, #12151f 0%, #0a0c14 100%)'
            }}
        >
            {/* SVG Animation Container */}
            <div className="relative w-full max-w-md aspect-square">
                <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full"
                    style={{ overflow: 'visible' }}
                >
                    <defs>
                        {/* Realistic rope filters with shadow and depth */}
                        {strands.map(strand => (
                            <filter key={`rope-${strand.id}`} id={`rope-${strand.id}`} x="-50%" y="-50%" width="200%" height="200%">
                                {/* Shadow */}
                                <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="blur"/>
                                <feOffset in="blur" dx="1" dy="1.5" result="offsetBlur"/>
                                <feFlood floodColor="#000000" floodOpacity="0.4" result="offsetColor"/>
                                <feComposite in="offsetColor" in2="offsetBlur" operator="in" result="shadow"/>
                                
                                {/* Soft glow for fiber texture */}
                                <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" result="softGlow"/>
                                
                                {/* Combine */}
                                <feMerge>
                                    <feMergeNode in="shadow"/>
                                    <feMergeNode in="softGlow"/>
                                    <feMergeNode in="SourceGraphic"/>
                                </feMerge>
                            </filter>
                        ))}
                        
                        {/* Braided fiber texture */}
                        <pattern id="braidTexture" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
                            <path d="M 0 3 Q 3 0, 6 3" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" fill="none"/>
                            <path d="M 0 3 Q 3 6, 6 3" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" fill="none"/>
                        </pattern>
                    </defs>

                    {/* Animated braided strands - morphing smoothly from tangled to untangled */}
                    {strands.map((strand, index) => (
                        <g key={strand.id}>
                            {/* Shadow layer for depth */}
                            <motion.path
                                stroke={strand.shadowColor}
                                strokeWidth="5"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                opacity="0.25"
                                initial={{
                                    d: strand.tangledPath,
                                    pathLength: 0,
                                    opacity: 0
                                }}
                                animate={{
                                    d: [
                                        strand.tangledPath,
                                        strand.tangledPath,
                                        strand.tangledPath,
                                        strand.untangledPath
                                    ],
                                    pathLength: [0, 1, 1, 1],
                                    opacity: [0, 0.25, 0.25, 0.08]
                                }}
                                transition={{
                                    duration: strand.duration,
                                    delay: strand.delay,
                                    ease: [0.33, 1, 0.68, 1],
                                    times: [0, 0.12, 0.5, 1]
                                }}
                            />
                            
                            {/* Main braided strand */}
                            <motion.path
                                stroke={strand.color}
                                strokeWidth="4.5"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                filter={`url(#rope-${strand.id})`}
                                style={{ stroke: `url(#braidTexture)` }}
                                initial={{
                                    d: strand.tangledPath,
                                    pathLength: 0,
                                    opacity: 0
                                }}
                                animate={{
                                    d: [
                                        strand.tangledPath,
                                        strand.tangledPath,
                                        strand.tangledPath,
                                        strand.untangledPath
                                    ],
                                    pathLength: [0, 1, 1, 1],
                                    opacity: [0, 0.95, 0.95, 0.35],
                                    strokeWidth: [4.5, 4.5, 4.5, 3.5]
                                }}
                                transition={{
                                    duration: strand.duration,
                                    delay: strand.delay,
                                    ease: [0.33, 1, 0.68, 1],
                                    times: [0, 0.12, 0.5, 1],
                                    d: {
                                        duration: strand.duration,
                                        ease: [0.33, 1, 0.68, 1],
                                    }
                                }}
                            />
                            
                            {/* Secondary strand color for braid effect */}
                            <motion.path
                                stroke={strand.color}
                                strokeWidth="4.5"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                opacity="0.85"
                                initial={{
                                    d: strand.tangledPath,
                                    pathLength: 0,
                                    opacity: 0
                                }}
                                animate={{
                                    d: [
                                        strand.tangledPath,
                                        strand.tangledPath,
                                        strand.tangledPath,
                                        strand.untangledPath
                                    ],
                                    pathLength: [0, 1, 1, 1],
                                    opacity: [0, 0.85, 0.85, 0.3]
                                }}
                                transition={{
                                    duration: strand.duration,
                                    delay: strand.delay + 0.05,
                                    ease: [0.33, 1, 0.68, 1],
                                    times: [0, 0.12, 0.5, 1]
                                }}
                            />
                            
                            {/* Highlight strand for shine */}
                            <motion.path
                                stroke="rgba(255, 255, 255, 0.3)"
                                strokeWidth="1.8"
                                fill="none"
                                strokeLinecap="round"
                                strokeDasharray="4 8"
                                initial={{
                                    d: strand.tangledPath,
                                    pathLength: 0,
                                    opacity: 0
                                }}
                                animate={{
                                    d: [
                                        strand.tangledPath,
                                        strand.tangledPath,
                                        strand.tangledPath,
                                        strand.untangledPath
                                    ],
                                    pathLength: [0, 1, 1, 1],
                                    opacity: [0, 0.5, 0.5, 0.15]
                                }}
                                transition={{
                                    duration: strand.duration,
                                    delay: strand.delay + 0.08,
                                    ease: [0.33, 1, 0.68, 1],
                                    times: [0, 0.12, 0.5, 1]
                                }}
                            />
                            
                            {/* Dark weave for braid depth */}
                            <motion.path
                                stroke="rgba(0, 0, 0, 0.25)"
                                strokeWidth="1.5"
                                fill="none"
                                strokeLinecap="round"
                                strokeDasharray="3 9"
                                strokeDashoffset={index * 3}
                                initial={{
                                    d: strand.tangledPath,
                                    pathLength: 0,
                                    opacity: 0
                                }}
                                animate={{
                                    d: [
                                        strand.tangledPath,
                                        strand.tangledPath,
                                        strand.tangledPath,
                                        strand.untangledPath
                                    ],
                                    pathLength: [0, 1, 1, 1],
                                    opacity: [0, 0.45, 0.45, 0.12]
                                }}
                                transition={{
                                    duration: strand.duration,
                                    delay: strand.delay + 0.1,
                                    ease: [0.33, 1, 0.68, 1],
                                    times: [0, 0.12, 0.5, 1]
                                }}
                            />
                        </g>
                    ))}

                    {/* Center point - subtle pulse */}
                    <motion.circle
                        cx="50"
                        cy="50"
                        r="1.5"
                        fill="#f2b84b"
                        initial={{ opacity: 0.6, scale: 1 }}
                        animate={{ 
                            opacity: [0.6, 0.3, 0],
                            scale: [1, 1.5, 2]
                        }}
                        transition={{
                            duration: 50,
                            ease: "easeOut"
                        }}
                    />
                </svg>
            </div>

            {/* Text overlay */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={showText ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-x-0 bottom-1/4 text-center px-6"
            >
                <h2 className="text-2xl md:text-3xl font-light text-light leading-relaxed">
                    Let's untangle this — one step at a time.
                </h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={showText ? { opacity: 1 } : {}}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="text-muted text-sm md:text-base mt-3"
                >
                    Clarity over noise. Understanding over urgency.
                </motion.p>
            </motion.div>

            {/* Subtle Untangled wordmark */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.4, 0] }}
                transition={{ 
                    duration: 60,
                    times: [0, 0.5, 1],
                    ease: "easeInOut"
                }}
                className="absolute top-12 left-1/2 transform -translate-x-1/2"
            >
                <span className="text-golden/40 text-sm tracking-wider font-light">
                    UNTANGLED
                </span>
            </motion.div>
        </motion.div>
    );
}