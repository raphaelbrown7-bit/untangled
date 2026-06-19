import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Waves, Heart, Compass } from 'lucide-react';

export default function StartHere() {
    const principles = [
        {
            icon: Clock,
            title: "You are not behind",
            content: "Markets don't move on calendars. They move in behavioral waves. The idea that you 'missed it' assumes there was a perfect moment — there wasn't. Understanding takes time. That time starts now."
        },
        {
            icon: Waves,
            title: "Confusion is normal",
            content: "Crypto feels overwhelming because it touches money, technology, and behavior all at once. Most people feel lost at first. That feeling doesn't mean you're slow — it means you're paying attention."
        },
        {
            icon: Heart,
            title: "We take one idea at a time",
            content: "Not ten concepts in one sitting. Not a flood of links. One clear explanation. Then the next. Then the next. Clarity builds slowly, and that's okay."
        },
        {
            icon: Compass,
            title: "This is orientation, not urgency",
            content: "You won't find countdowns here. No 'act now' pressure. No price predictions. Just calm guidance that helps you understand the environment you're in."
        }
    ];

    return (
        <div className="min-h-screen px-6 py-12">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-light text-light mb-6">
                        Welcome to <span className="text-golden">Untangled</span>
                    </h1>
                    <p className="text-xl text-muted leading-relaxed">
                        Before we start learning, let's set the right tone.
                    </p>
                </motion.div>
                
                {/* Principles */}
                <div className="space-y-8 mb-16">
                    {principles.map((principle, idx) => (
                        <motion.div
                            key={principle.title}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.15 }}
                            className="p-8 rounded-2xl bg-cosmic-navy-light border border-cosmic"
                        >
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-golden/10 flex items-center justify-center">
                                    <principle.icon className="h-6 w-6 text-golden" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-medium text-light mb-3">
                                        {principle.title}
                                    </h3>
                                    <p className="text-muted leading-relaxed">
                                        {principle.content}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
                
                {/* Closing Note */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-center p-8 rounded-2xl bg-cosmic-navy-lighter border border-golden/20"
                >
                    <p className="text-light text-lg leading-relaxed mb-6">
                        Learning doesn't need to feel rushed.
                        <br />
                        Take your time. Ask questions. Come back when you need to.
                    </p>
                    <p className="text-muted mb-8">
                        When you're ready, the modules are waiting.
                    </p>
                    <Link to={createPageUrl('Learn')}>
                        <Button className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-5 text-base rounded-xl">
                            Start Learning
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}