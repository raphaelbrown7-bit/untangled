import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import ActionableStep from '@/components/ActionableStep';
import QuizQuestion from '@/components/interactive/QuizQuestion';
import ReflectionPrompt from '@/components/interactive/ReflectionPrompt';

const lessons = [
    {
        title: 'Money Needs a Job',
        content: `Money sitting still is not working. It is waiting.

Most people think of money as something to save. Something to hold. Something that represents security just by existing.

But money, like anything else, has to be positioned. It has to have a purpose.

Money can preserve. It can grow. It can position you for what comes next. But it cannot do all three at once. And if you do not assign it a role, it will slowly lose value over time.

This is why movement matters. Not movement for the sake of activity. But movement with structure. With purpose. With clarity about what each part of your capital is meant to do.

Preservation protects against loss.
Growth builds over time.
Positioning prepares you for opportunity.

When you understand this, you stop reacting and start directing.

Here is what this means in practice: You do not have one pile of money. You have three.

Pile one is your foundation. This is your emergency fund, your reserves, the money that protects you from going backward. Its job is preservation. You are not trying to grow this money. You are trying to keep it safe and accessible.

Pile two is your growth engine. This money is positioned to compound over years. It is invested in assets that appreciate—stocks, real estate, crypto, businesses. Its job is to multiply. You are not trying to access this money. You are trying to let it work.

Pile three is your opportunity fund. This is money waiting for the right moment. A market dip. A business opportunity. A strategic move. Its job is positioning. You are not trying to preserve or grow it aggressively. You are trying to stay ready.

Most people mix all three piles into one account and wonder why nothing feels clear. When you need safety, you have to sell growth assets at the wrong time. When you see opportunity, you have no capital ready.

Strategic movement means knowing which pile you are building, which pile you are using, and which pile is working without you.

This is not complicated. It is just deliberate.`,
        actionable: {
            title: "Give Your Money Three Jobs",
            steps: [
                "Divide your current savings into three mental (or actual) buckets: Foundation, Growth, and Opportunity.",
                "Foundation = 3-6 months expenses. If you don't have it yet, build this first. Stop here until it's done.",
                "Growth = Money you won't touch for 5+ years. Put it somewhere that compounds (index funds, crypto, assets).",
                "Opportunity = 10-20% of net worth in cash or stable assets, ready for when the right move appears."
            ],
            example: "You have $10,000. Put $5,000 in foundation (high-yield savings), $4,000 in growth (S&P 500 or Bitcoin), $1,000 in opportunity (cash for when Bitcoin dips 40%). Now each dollar has a clear job."
        },
        reflection: "Look at your current savings. What 'job' is each dollar doing right now? Is it preserving, growing, or waiting for opportunity? Or is it just... sitting there with no clear purpose?",
        gauge: 'awareness'
    },
    {
        title: 'Movement Beats Timing',
        content: `Most people wait for the right moment. The perfect entry. The clear signal.

But perfect timing does not exist. And waiting for it costs more than most realize.

The real advantage is not knowing when. It is knowing how to move regardless of when.

This is what structure provides. It allows you to act without needing to predict the future. It allows you to build momentum even when conditions are unclear.

Movement is not about being reckless. It is about being positioned. About having a system that works whether markets rise, fall, or stay sideways.

Timing tries to outsmart the future.
Structure tries to participate in it.

One relies on prediction. The other relies on design.

Here is the difference:

Timing says: "I will invest when the market drops 20%." But when it drops 20%, fear takes over and you wait for 30%. When it hits 30%, you wait for 40%. By the time you feel safe, the recovery already happened. You missed it trying to be perfect.

Movement says: "I will invest $500 every month no matter what the market does." When it is high, you buy less. When it is low, you buy more. Over time, you average out the noise. You never get the perfect price, but you never miss the opportunity either.

This is called dollar-cost averaging, and it is one of the simplest ways to remove emotion from investing.

But movement is not just about buying. It is about having a system for every decision:

When do you take profits? Not "when it feels right." When it hits a predetermined target.
When do you cut losses? Not "when you feel scared." When it drops below a predetermined threshold.
When do you rebalance? Not "when something feels off." Every quarter, automatically.

Structure removes the need to be smart in the moment. It makes decisions ahead of time, when you are calm, and executes them automatically when emotions are high.

Timing depends on being right. Structure depends on being consistent.

And over time, consistency wins.`,
        actionable: {
            title: "Set Your Movement System",
            steps: [
                "Pick one asset you want to build over time (index fund, Bitcoin, real estate fund—doesn't matter).",
                "Set up automatic monthly contributions. Same day every month. Same amount. Don't think, just automate.",
                "Write down your rule: 'I will not sell this until [specific date or goal].' Tape it somewhere visible."
            ],
            example: "You decide to buy $200 of Bitcoin every month for 3 years. Some months it's $60k/coin. Some months it's $30k/coin. You don't try to guess. By year 3, you've averaged a fair price and removed all emotional decisions from the process."
        },
        quiz: {
            question: "What's the main advantage of dollar-cost averaging over trying to time the market?",
            options: [
                "It guarantees higher returns",
                "It removes emotional decisions and ensures consistent participation",
                "It always buys at the lowest price",
                "It eliminates all investment risk"
            ],
            correctAnswer: "It removes emotional decisions and ensures consistent participation",
            explanation: "Dollar-cost averaging doesn't guarantee the best price or highest returns, but it removes the need to be right about timing. You participate consistently whether markets are high or low, and over time, you average out the volatility."
        },
        gauge: 'navigation'
    },
    {
        title: 'Why Most People Freeze',
        content: `Most people do not struggle because they lack knowledge. They struggle because they do not know what to do first.

When everything feels important, nothing moves.

This is why order matters. Not because there is one perfect sequence. But because clarity about priorities removes hesitation.

Preservation comes before growth.
Structure comes before opportunity.
Stability comes before expansion.

When you try to do everything at once, you end up doing nothing well. But when you understand hierarchy—when you know what needs to be in place before the next step—movement becomes simple.

You are not guessing. You are following structure.

Here is what freezing looks like:

Someone wants to invest in crypto. But they also need an emergency fund. And they want to pay down debt. And they heard about real estate. And stocks seem important too.

Every option feels urgent. Every choice feels critical. So they do nothing. Because doing the wrong thing feels worse than doing nothing.

This is paralysis by possibility.

The solution is not more information. It is a clear hierarchy. A sequence that removes the guesswork.

Here is the order:

Step 1: Foundation. Build 3-6 months of expenses in liquid savings. Nothing else matters if you do not have this.
Step 2: Eliminate high-interest debt. If you are paying 18% on credit cards, you cannot outgrow that with investments.
Step 3: Growth. Once foundation and debt are handled, start building wealth. Index funds, crypto, real estate—whatever fits your risk profile.
Step 4: Optimization. Only after the first three are in place do you worry about tax strategies, advanced techniques, and edge cases.

Most people try to do step 4 before step 1. They optimize before they stabilize. And then they wonder why everything feels fragile.

When you know the order, decisions become simple. You do not ask, "What should I do?" You ask, "What step am I on?"

And then you execute that step. Nothing else.`,
        actionable: {
            title: "Find Your Current Step",
            steps: [
                "Write down these 4 steps: Foundation, Debt, Growth, Optimization. Put a checkmark next to each one you've truly completed.",
                "Whatever the first unchecked step is—that's your focus. Not the one after it. Not all of them. Just that one.",
                "Set a completion goal for that step. Once you hit it, move to the next. Do not skip. Do not multitask."
            ],
            example: "You have $10k saved (Step 1: ✓), but $15k in credit card debt at 19% interest (Step 2: ✗). Ignore crypto. Ignore stocks. Pay the debt. Then move to Step 3. Order removes confusion."
        },
        quiz: {
            question: "You have $5k saved and $10k in credit card debt at 18% interest. What should you prioritize?",
            options: [
                "Invest the $5k in crypto for higher returns",
                "Keep building savings to 6 months before addressing debt",
                "Pay down the high-interest debt first",
                "Split it: $2.5k to debt, $2.5k to investments"
            ],
            correctAnswer: "Pay down the high-interest debt first",
            explanation: "You can't outgrow 18% interest with investments. Pay high-interest debt before growth investments. Order matters: Foundation → Debt → Growth → Optimization. Follow the sequence."
        },
        reflection: "Which step are you actually on right now? Be honest. Are you trying to optimize (step 4) before you've completed foundation (step 1)?",
        gauge: 'both'
    },
    {
        title: 'When It Becomes Bigger Than You',
        content: `At some point, the question changes.

It stops being about what you can build in your lifetime. It becomes about what continues after you.

This is not about wealth for its own sake. It is about continuity. About building something that does not reset with every generation.

Most families lose momentum not because they were careless. But because they built for themselves, not for what comes after.

Strategic movement is not just about your life. It is about the system you leave behind. The knowledge you transfer. The structure that holds even when you are no longer there.

This is when money stops being personal. And becomes responsibility.

There is a moment when you realize: I am not just managing money. I am designing what my children inherit.

Not just assets. Not just accounts. But systems. Mindsets. Structures.

Most people never think this way. They focus on accumulation. They build a pile. And when they die, they leave that pile to the next generation with no instructions, no context, no philosophy.

And the next generation makes different decisions. Because they do not understand why things were done the way they were done. They do not have the same constraints. They do not have the same goals.

So they liquidate. Or they spend. Or they ignore it and let it decay.

Not because they are irresponsible. But because they inherited assets without understanding.

Strategic movement at this level is not about you anymore. It is about designing systems that transfer cleanly. That make sense to people who were not there when you built them. That can be maintained without your constant involvement.

This means:

Clear documentation: What is each asset for? When should it be used? What are the rules?
Education: Teaching the principles, not just the tactics. Why patience matters. What compounding looks like. How to think about risk.
Structure: Building systems that do not depend on one person understanding everything. Trusts. Automation. Professional oversight.

When you do this right, what you leave behind is not just money. It is a platform. A system that allows the next generation to start ahead instead of starting over.

That is the shift from personal movement to generational design.`,
        actionable: {
            title: "Design Your Legacy System",
            steps: [
                "Create a 'Legacy Brief'—one document explaining your financial philosophy, not just your holdings. Why did you build it this way?",
                "Identify which assets are for preservation, which are for growth, and which are for opportunity. Make this crystal clear.",
                "Share this document with your beneficiaries NOW. Let them ask questions while you're alive to answer. Update it annually."
            ],
            example: "A mother leaves $200k in Bitcoin with no explanation. Her kids sell it immediately in a panic, thinking it's too risky. With a Legacy Brief explaining 'This is a 10-year hold, not for immediate spending,' they would have held. Context creates continuity."
        },
        reflection: "If you died tomorrow, would the people inheriting your wealth understand why you built it the way you did? Would they know what to keep, what to sell, and what to never touch?",
        gauge: 'ownership'
    }
];

function Gauges({ awareness, navigation, ownership, mode }) {
    const opacity = mode === 'hidden' ? 'opacity-0' : mode === 'faint' ? 'opacity-20' : 'opacity-100';
    
    return (
        <div className={`fixed top-24 right-6 space-y-3 transition-opacity duration-500 ${opacity} hidden md:block`}>
            <div className="text-right">
                <div className="text-xs text-muted mb-1">Awareness</div>
                <div className="w-24 h-1.5 bg-cosmic-navy-lighter rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-golden"
                        initial={{ width: 0 }}
                        animate={{ width: `${awareness}%` }}
                        transition={{ duration: 0.8 }}
                    />
                </div>
            </div>
            <div className="text-right">
                <div className="text-xs text-muted mb-1">Navigation</div>
                <div className="w-24 h-1.5 bg-cosmic-navy-lighter rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-golden"
                        initial={{ width: 0 }}
                        animate={{ width: `${navigation}%` }}
                        transition={{ duration: 0.8 }}
                    />
                </div>
            </div>
            <div className="text-right">
                <div className="text-xs text-muted mb-1">Ownership</div>
                <div className="w-24 h-1.5 bg-cosmic-navy-lighter rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-golden"
                        initial={{ width: 0 }}
                        animate={{ width: `${ownership}%` }}
                        transition={{ duration: 0.8 }}
                    />
                </div>
            </div>
        </div>
    );
}

export default function ProPillar3() {
    const [step, setStep] = useState(1);
    const [gauges, setGauges] = useState({ awareness: 0, navigation: 0, ownership: 0 });
    const [gaugeMode, setGaugeMode] = useState('faint');

    const queryClient = useQueryClient();

    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: () => base44.auth.me()
    });

    const { data: progress } = useQuery({
        queryKey: ['userProgress', user?.email],
        queryFn: async () => {
            const results = await base44.entities.UserProgress.filter({ user_email: user.email });
            return results[0] || null;
        },
        enabled: !!user
    });

    const updateProgressMutation = useMutation({
        mutationFn: async (data) => {
            return await base44.entities.UserProgress.update(progress.id, data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['userProgress'] });
        }
    });

    const handleNext = () => {
        if (step === 1) {
            setGauges({ awareness: 25, navigation: 0, ownership: 0 });
            setStep(2);
        } else if (step === 2) {
            setGauges({ awareness: 30, navigation: 15, ownership: 0 });
            setStep(3);
        } else if (step === 3) {
            setGauges({ awareness: 35, navigation: 25, ownership: 10 });
            setStep(4);
        } else if (step === 4) {
            setGauges({ awareness: 40, navigation: 35, ownership: 20 });
            setStep(5);
        } else if (step === 5) {
            setGaugeMode('hidden');
            setStep(6);
        } else {
            setStep(step + 1);
        }
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };



    const renderContent = () => {
        if (step === 1) {
            return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 text-center"
                >
                    <h1 className="text-3xl md:text-4xl font-light text-light mb-4">
                        Pillar 3: Strategic Movement
                    </h1>
                    <h2 className="text-2xl md:text-3xl text-golden font-light mb-8">
                        This Is Where Clarity Becomes Direction
                    </h2>
                    
                    <div className="space-y-6 text-lg md:text-xl text-muted leading-relaxed max-w-2xl mx-auto">
                        <p>Structure over timing.</p>
                        <p>Responsibility for what comes after.</p>
                    </div>
                    
                    <Button onClick={handleNext} className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-6 text-lg rounded-xl mt-8">
                        Begin Pillar 3
                    </Button>
                </motion.div>
            );
        }

        if (step >= 2 && step <= 5) {
            const lessonIndex = step - 2;
            const lesson = lessons[lessonIndex];

            if (!lesson) {
                handleNext();
                return null;
            }
            
            return (
                <motion.div
                    key={`lesson-${lessonIndex}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    <h1 className="text-2xl md:text-3xl font-light text-light text-center leading-relaxed">
                        {lesson.title}
                    </h1>
                    
                    <div className="prose prose-invert max-w-none">
                        {lesson.content.split('\n\n').map((paragraph, idx) => (
                            <p key={idx} className="text-lg md:text-xl text-muted leading-relaxed text-center mb-6">
                                {paragraph.split('\n').map((line, lineIdx) => (
                                    <span key={lineIdx}>
                                        {line}
                                        {lineIdx < paragraph.split('\n').length - 1 && <br />}
                                    </span>
                                ))}
                            </p>
                        ))}
                    </div>
                    
                    {lesson.actionable && (
                        <ActionableStep
                            title={lesson.actionable.title}
                            steps={lesson.actionable.steps}
                            example={lesson.actionable.example}
                        />
                    )}
                    
                    {lesson.quiz && (
                        <QuizQuestion
                            question={lesson.quiz.question}
                            options={lesson.quiz.options}
                            correctAnswer={lesson.quiz.correctAnswer}
                            explanation={lesson.quiz.explanation}
                        />
                    )}
                    
                    {lesson.reflection && (
                        <ReflectionPrompt prompt={lesson.reflection} />
                    )}
                    
                    <div className="flex justify-between items-center mt-8">
                        <button
                            onClick={handleBack}
                            className="text-muted hover:text-golden transition-colors text-sm"
                        >
                            Back
                        </button>
                        <Button onClick={handleNext} className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-5 rounded-xl">
                            {step === 5 ? 'Continue' : 'Next'}
                        </Button>
                    </div>
                </motion.div>
            );
        }

        if (step === 6) {
            if (progress && !progress.pillar_3_completed) {
                updateProgressMutation.mutate({
                    pillar_3_completed: true
                });
            }
            return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    <h1 className="text-2xl md:text-3xl font-light text-light text-center mb-8">
                        Here's How You Now See It
                    </h1>
                    
                    <p className="text-xl text-light text-center mt-8 italic">
                        You are no longer moving from reaction.<br />
                        You are moving from structure.
                    </p>
                    
                    <div className="flex justify-center mt-8">
                        <Button onClick={() => {
                            setGaugeMode('full');
                            setGauges({ awareness: 100, navigation: 100, ownership: 100 });
                            handleNext();
                        }} className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-5 rounded-xl">
                            Continue
                        </Button>
                    </div>
                </motion.div>
            );
        }

        if (step === 7) {
            return (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-12 text-center"
                >
                    <div className="space-y-8 max-w-2xl mx-auto">
                        <div className="space-y-4">
                            <div className="text-golden text-sm uppercase tracking-wide">Awareness</div>
                            <div className="w-full h-3 bg-cosmic-navy-lighter rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-golden"
                                    initial={{ width: 0 }}
                                    animate={{ width: '100%' }}
                                    transition={{ duration: 1.5, delay: 0.3 }}
                                />
                            </div>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="text-golden text-sm uppercase tracking-wide">Navigation</div>
                            <div className="w-full h-3 bg-cosmic-navy-lighter rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-golden"
                                    initial={{ width: 0 }}
                                    animate={{ width: '100%' }}
                                    transition={{ duration: 1.5, delay: 0.8 }}
                                />
                            </div>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="text-golden text-sm uppercase tracking-wide">Ownership</div>
                            <div className="w-full h-3 bg-cosmic-navy-lighter rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-golden"
                                    initial={{ width: 0 }}
                                    animate={{ width: '100%' }}
                                    transition={{ duration: 1.5, delay: 1.3 }}
                                />
                            </div>
                        </div>
                    </div>
                    
                    <Button onClick={handleNext} className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-5 rounded-xl mt-12">
                        Continue
                    </Button>
                </motion.div>
            );
        }

        if (step === 8) {
            return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 text-center py-20"
                >
                    <p className="text-2xl md:text-3xl font-light text-light leading-relaxed mb-12">
                        You have learned how money really works and how to move strategically.<br />
                        Next, you will learn how to design your own architecture.
                    </p>
                    
                    <div className="flex flex-col gap-4 max-w-md mx-auto">
                        <Link to={createPageUrl('ProPillar4')}>
                            <Button className="w-full bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-5 rounded-xl">
                                Continue
                            </Button>
                        </Link>
                        <Link to={createPageUrl('Home')}>
                            <Button variant="outline" className="w-full border-cosmic hover:bg-cosmic-navy-light text-light px-8 py-5 rounded-xl">
                                Home
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            );
        }
    };

    return (
        <div className="min-h-screen bg-cosmic-navy px-6 py-12 md:py-20">
            {step >= 2 && (
                <Gauges
                    awareness={gauges.awareness}
                    navigation={gauges.navigation}
                    ownership={gauges.ownership}
                    mode={gaugeMode}
                />
            )}
            
            <div className="max-w-3xl mx-auto">
                {step === 1 && (
                    <Link
                        to={createPageUrl('ProPillar2')}
                        className="text-muted hover:text-golden transition-colors flex items-center gap-2 text-sm mb-8"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back
                    </Link>
                )}
                
                <AnimatePresence mode="wait">
                    {renderContent()}
                </AnimatePresence>
            </div>
        </div>
    );
}