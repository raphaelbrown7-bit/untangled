import { motion } from 'framer-motion';
import { useState } from 'react';
import RopeTransition from '@/components/RopeTransition';

export default function ProEntryCinematic({ onComplete }) {
    const [done, setDone] = useState(false);

    if (done) return null;

    return (
        <>
            <RopeTransition
                fullscreen
                onComplete={() => {
                    setDone(true);
                    onComplete();
                }}
            />
            {/* Tagline overlay — sits above the rope fullscreen layer */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.2 }}
                className="fixed inset-0 z-[201] flex items-end justify-center pb-[28%] pointer-events-none"
            >
                <div className="text-center space-y-1">
                    <h2 className="text-2xl md:text-3xl font-light tracking-wide" style={{ color: '#D8D8D8', fontFamily: 'Georgia, serif' }}>
                        Clarity changes everything.
                    </h2>
                    <p className="text-base font-light tracking-widest" style={{ color: 'rgba(220,220,220,0.6)' }}>
                        Welcome to Pro.
                    </p>
                </div>
            </motion.div>
        </>
    );
}