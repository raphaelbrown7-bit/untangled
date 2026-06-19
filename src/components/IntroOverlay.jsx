import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { X } from 'lucide-react';

export default function IntroOverlay({ onComplete }) {
    const [show, setShow] = useState(false);
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        const optedOut = localStorage.getItem('untangled_intro_optout');
        if (optedOut === 'true') {
            onComplete();
        } else {
            setShow(true);
            // Show button 1 minute 40 seconds before the end (at 60 seconds)
            const buttonTimer = setTimeout(() => {
                setShowButton(true);
            }, 60000);
            
            return () => {
                clearTimeout(buttonTimer);
            };
        }
    }, [onComplete]);

    const handleEnter = () => {
        setShow(false);
        setTimeout(onComplete, 500);
    };

    const handleOptOut = () => {
        localStorage.setItem('untangled_intro_optout', 'true');
        setShow(false);
        setTimeout(onComplete, 500);
    };

    const handleSkip = () => {
        setShow(false);
        setTimeout(onComplete, 500);
    };

    if (!show) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
            >
                {/* Cinematic background image */}
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: 'url("https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695abc434c0eaa83d16cbb2a/8a5e1617d_IMG_0119.png")',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                        filter: 'brightness(0.22) contrast(0.85) saturate(0.7) blur(8px)',
                        transform: 'scale(1.05)', // prevents blur edge bleed
                    }}
                />
                {/* Dark gradient overlay — heavy top, slightly lighter mid, heavy bottom */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.78) 40%, rgba(0,0,0,0.78) 60%, rgba(0,0,0,0.93) 100%)',
                    }}
                />

                {/* Film grain effect */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
                    backgroundRepeat: 'repeat',
                }} />

                {/* Skip button */}
                <button
                    onClick={handleSkip}
                    className="absolute top-5 right-5 z-10 flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg px-3 py-1.5 transition-all duration-200 backdrop-blur-sm"
                >
                    <span>Skip</span>
                    <X className="h-3.5 w-3.5" />
                </button>

                {/* Content */}
                <div className="intro-overlay-container">
                    <motion.div
                        initial={{ y: '160vh', opacity: 0 }}
                        animate={{ y: '-100%', opacity: 1 }}
                        transition={{ 
                            y: {
                                duration: 132,
                                ease: 'linear',
                                delay: 5
                            },
                            opacity: {
                                duration: 2,
                                ease: 'easeIn'
                            }
                        }}
                        className="intro-scrolling-content"
                    >
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0 }}
                                className="intro-line"
                            >
                                There's a kind of invasion that doesn't announce itself.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="intro-line"
                            >
                                No alarms.<br />
                                No enemies.<br />
                                No collapse overnight.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.8 }}
                                className="intro-line"
                            >
                                It arrives quietly — through systems that work just well enough to survive inside,<br />
                                but never well enough to escape.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 1.2 }}
                                className="intro-line"
                            >
                                People don't lose freedom all at once.<br />
                                They lose leverage.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 1.6 }}
                                className="intro-line"
                            >
                                Jobs turn into gigs.<br />
                                Ownership is replaced by systems you don't control.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 2.0 }}
                                className="intro-line"
                            >
                                Rules change without explanation.<br />
                                Pressure increases without warning.<br />
                                And somehow, everyone is expected to adapt… silently.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 2.4 }}
                                className="intro-line"
                            >
                                We're told this is normal.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 2.8 }}
                                className="intro-line"
                            >
                                But what's really happening is simpler than it sounds:
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 3.2 }}
                                className="intro-line"
                            >
                                Power no longer needs force.<br />
                                It only needs structure.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 3.6 }}
                                className="intro-line"
                            >
                                And if you don't understand the structure you're living inside,<br />
                                you don't fail —<br />
                                you adjust downward.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 4.0 }}
                                className="intro-line"
                            >
                                You work harder for less control.<br />
                                You stay busy without building stability.<br />
                                You survive… but you don't move.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 4.4 }}
                                className="intro-line"
                            >
                                This isn't a lesson about money.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 4.8 }}
                                className="intro-line"
                            >
                                It's about agency.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 5.2 }}
                                className="intro-line"
                            >
                                It's about knowing where you stand<br />
                                when the world quietly shifts under your feet.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 5.6 }}
                                className="intro-line"
                            >
                                This exists for one reason:
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 6.0 }}
                                className="intro-line"
                            >
                                So you don't wake up one day realizing the game changed…<br />
                                and nobody taught you how to move inside it.
                            </motion.p>
                    </motion.div>

                    {showButton && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 2 }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <div className="text-center space-y-4">
                                <Button
                                    onClick={handleEnter}
                                    className="bg-golden hover:bg-golden-dark text-cosmic-navy px-12 py-6 text-lg rounded-xl font-medium"
                                >
                                    Enter Untangled
                                </Button>
                                <button
                                    onClick={handleOptOut}
                                    className="block mx-auto text-sm text-gray-500 hover:text-gray-400 transition-colors"
                                >
                                    Don't show this again
                                </button>
                            </div>
                        </motion.div>
                    )}
                </div>

                <style jsx>{`
                    .intro-overlay-container {
                        max-width: 64rem;
                        margin: 0 auto;
                        padding: 0 1.5rem;
                        height: 100vh;
                        display: flex;
                        align-items: flex-end;
                        justify-content: center;
                        overflow: hidden;
                        position: relative;
                    }

                    .intro-scrolling-content {
                        text-align: center;
                        padding-bottom: 100vh;
                    }

                    .intro-line {
                        line-height: 1.3;
                        font-size: clamp(0.95rem, 3.5vw, 2rem);
                        color: #e8e6e3;
                        margin-bottom: clamp(0.5rem, 1.5vh, 1.5rem);
                    }

                    @media (min-width: 1024px) {
                        .intro-overlay-container {
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            padding-top: 120px;
                            padding-bottom: 120px;
                        }

                        .intro-scrolling-content {
                            max-width: 800px;
                            margin: auto;
                        }

                        .intro-line {
                            font-size: clamp(20px, 2.2vw, 28px);
                            line-height: 1.6;
                            margin-bottom: clamp(1rem, 2vh, 2rem);
                        }
                    }

                    @media (min-width: 768px) {
                        .intro-overlay-container {
                            padding: 0 2rem;
                        }
                    }
                `}</style>
            </motion.div>
        </AnimatePresence>
    );
}