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
        title: "How You're Positioned Inside the System",
        content: `Most people grow up believing that effort determines outcome. If you work harder, you move forward. If you sacrifice more, things improve. That belief feels fair, and in many areas of life, it is.

But financially, effort alone does not determine direction. Structure does.

Two people can walk at the same speed. From the outside, they appear equal. But if one is standing on a moving walkway and the other is walking on the floor, their progress over time will be completely different. Not because one is better, but because one is positioned inside a system that multiplies movement.

That is how money works. Income pays once. When the work stops, the flow stops. Ownership and systems behave differently. They continue working beyond the initial effort. They do not require you to restart the process every time you need stability.

This is the difference between surviving inside a system and participating in how the system actually functions. It is not about being smarter. It is about being positioned.`,
        actionable: {
            title: "How to Map Your Position",
            steps: [
                "List all your current income sources. Mark each as either 'active' (requires your time) or 'passive' (works without you).",
                "For each active income source, ask: 'If I stopped showing up tomorrow, does this continue?' If no, it's pure labor exchange.",
                "Identify ONE thing you could shift this month—not to eliminate work, but to create something that compounds (a skill, a system, a small asset)."
            ],
            example: "If you earn $5,000/month from a job and $0 from anything else, you're 100% dependent on active income. The goal isn't to quit your job—it's to gradually add income streams that don't require your constant presence."
        },
        gauge: 'awareness',
        priority: 'beginner'
    },
    {
        title: 'Earning Money vs Making Money',
        content: `Most people earn money. Very few make money.

Earning means you trade time for payment. You show up, you perform a task, you receive compensation. When you stop showing up, the money stops coming.

Making money means building something that produces value beyond the hours you put in. When done correctly, it continues after you walk away.

This is not about being lazy. This is about leverage.

When you earn, you are paid for effort. When you make, you are paid for results that compound over time.

Most people never make this shift. Not because they cannot. But because they were never taught that the shift exists.`,
        actionable: {
            title: "Start Building One Asset This Quarter",
            steps: [
                "Choose ONE thing to build: a skill you can monetize, a small digital product, or knowledge others would pay for.",
                "Set aside 3 hours per week (yes, just 3) to build it. Consistency matters more than intensity.",
                "By month 3, test if someone will pay $1 for it. If yes, you've created leverage. If no, adjust and try again."
            ],
            example: "A teacher earns $60/hour tutoring students live. She records 10 of her best lessons and sells access for $50. Now she earns while sleeping. That's the shift from earning to making."
        },
        gauge: 'awareness',
        priority: 'beginner'
    },
    {
        title: 'Why Hard Work Alone Feels Fragile',
        content: `Hard work is not wrong. Responsibility is not wrong. Showing up is not wrong. But many people reach a point where something still feels unstable beneath all of it.

You can do everything you were taught. Work consistently. Be dependable. Try to stay ahead of the next bill. And still feel like one unexpected moment could undo everything. One job change. One medical issue. One major repair.

That feeling is not failure. It is structure.

Imagine trying to fill a bucket with a hole in the bottom. You can pour faster. You can work harder. But unless the structure changes, the urgency never disappears. Effort resets every cycle.

Stability is not about how much you earn. It is about whether what you build can still hold when life changes. Without compounding, preservation, and ownership, progress remains fragile no matter how disciplined you are.`,
        actionable: {
            title: "Plug One Leak This Month",
            steps: [
                "Track every dollar you spend for 7 days. Don't judge, just observe where money goes.",
                "Identify your biggest 'leak'—recurring expenses that drain value without building anything (unused subscriptions, convenience costs, etc.).",
                "Redirect just ONE of these leaks into something that compounds: an emergency fund, a learning investment, or a small asset."
            ],
            example: "You spend $200/month on food delivery. Cut it to $100. Put the other $100 into an index fund. In 10 years at 8% growth, that's $18,000. Same effort, different structure."
        },
        gauge: 'navigation',
        priority: 'intermediate'
    },
    {
        title: 'Systems Decide More Than Motivation',
        content: `Many people quietly assume that outcomes are personal. If progress feels slow, they conclude they must not be doing enough. That they need more discipline, more hustle, more sacrifice.

But most outcomes are structural.

Every system rewards certain behaviors and makes others harder to sustain. These rules are not announced. They are not taught. But they shape results over time whether you are aware of them or not.

This is why some choices compound while others constantly reset. Why some paths feel stable while others feel like constant effort just to stay in place.

If progress feels harder than it should, it is not always a motivation problem. Often, it is a design problem. Understanding how systems work changes what you choose to build inside them.

Think of it this way: A fish swimming upstream fights the current constantly. A fish swimming downstream moves with minimal effort. Same fish. Same energy. Different outcomes.

The system determines the result more than the effort does.

Financial systems work the same way. Some are designed to help you accumulate. Some are designed to extract from you. Tax structures, investment vehicles, debt instruments—each has built-in rules that either work for you or against you.

Most people never question the system they are in. They just assume that if they are not winning, they need to try harder. But harder effort in a broken system just means faster exhaustion.

This is why understanding structure matters more than increasing intensity. You can work twice as hard. But if the system is designed to extract value from you, working harder just means you lose more.

The solution is not more discipline. It is better design. It is choosing systems that reward the behaviors you can sustain. It is positioning yourself where the current flows in your direction, not against it.`,
        actionable: {
            title: "Audit Your Current Systems",
            steps: [
                "List your three biggest financial behaviors (saving, investing, spending, debt payments, etc.).",
                "For each one, ask: 'Does the system I'm using make this easier or harder?' (High-fee accounts make saving harder. Auto-invest makes investing easier.)",
                "Change ONE system this month to reduce friction on a behavior you want to sustain."
            ],
            example: "You want to invest but always forget. The system (manual transfers) fights you. Switch to auto-invest every payday. Now the system works for you, not against you. Same intention, different structure, better results."
        },
        quiz: {
            question: "Which system would be most effective for building wealth over time?",
            options: [
                "Manually deciding each month whether to invest based on how you feel",
                "Automatic monthly investments regardless of market conditions",
                "Waiting for the perfect market timing before investing",
                "Investing only when you have 'extra' money left over"
            ],
            correctAnswer: "Automatic monthly investments regardless of market conditions",
            explanation: "Automation removes emotion and creates consistency. Systems that require constant decision-making fail when motivation, energy, or clarity wanes. Structure beats motivation."
        },
        gauge: 'both',
        priority: 'intermediate'
    },
    {
        title: 'The Real Meaning of Financial Stability',
        content: `Financial stability is not about having a lot of money. It is about having systems that continue functioning when life disrupts your ability to work.

Most people confuse income with stability. They think that because money comes in regularly, they are stable. But if that income depends entirely on you showing up every day, it is not stability. It is dependency.

Stability is what remains when something unexpected happens.

It is the difference between having reserves and having systems. Between having savings and having assets that produce. Between working to survive and building something that survives without constant input.

This shift does not happen overnight. But it starts the moment you stop measuring stability by how much you earn and start measuring it by what continues when you cannot.

Real stability has three layers:

Layer one: Time. How long can you survive if income stops today? Most people measure this in weeks. Stable people measure it in months or years.

Layer two: Diversification. How many independent income streams do you have? If one fails, do the others continue? Most people have one stream. Stable people have multiple.

Layer three: Automation. How much of your financial life continues without your daily involvement? Most people require constant management. Stable people have systems that run themselves.

When you have all three—time, diversification, and automation—you have true stability. Because life can disrupt any single element, but it cannot disrupt all three at once.

Most people never reach layer one because they confuse earning with building. They focus on increasing income rather than creating systems. They optimize for today rather than designing for disruption.

But stability is not built in good times. It is built in preparation for bad times. And the only way to prepare is to design systems that do not depend on everything going right.`,
        actionable: {
            title: "Build Your Stability Score",
            steps: [
                "Calculate your 'survival time': Total savings ÷ Monthly expenses = X months. Target: 6 months minimum.",
                "Count your income streams. Job = 1. Side income = +1. Investment dividends = +1. Target: 3+ streams.",
                "List what's automated vs manual. If you handle it monthly, it's manual. If it runs without you, it's automated. Target: 80% automated."
            ],
            example: "Person A earns $10k/month, has $5k saved (0.5 months survival), 1 income stream, manages everything manually. Person B earns $6k/month, has $36k saved (6 months survival), 3 income streams, 80% automated. B is far more stable despite earning less."
        },
        reflection: "Calculate your current 'survival time.' How many months could you survive if your primary income stopped today? Does this number make you feel secure or anxious? What's one step you could take this month to improve it?",
        gauge: 'both',
        priority: 'advanced'
    },
    {
        title: 'When It Becomes Bigger Than You',
        content: `There is nothing wrong with having a job. Work is honorable. Responsibility is honorable. This is not about rejecting work or looking down on effort.

But at some point, the question changes.

It stops being only about your life. It becomes about who comes after you. There comes a moment when the choices you make today are really for people you may never even meet. When what you build is no longer just for survival, but for continuity.

Compounding, preservation, and ownership are not about luxury. They are about dignity across time. About building something that does not disappear the moment you stop working.

This is not greed. This is responsibility that comes with clarity.

Most people reach a moment when they realize: "I am not just living my life. I am setting the starting line for the next generation."

That realization changes everything.

You stop thinking only about your own comfort. You start thinking about what legacy you are leaving. Not legacy in the sense of monuments or fame. Legacy in the sense of: Did I make it easier or harder for who comes next?

Every generation either inherits advantage or starts from zero. The difference is not luck. It is whether the previous generation built with continuity in mind.

When you work only for yourself, your wealth resets when you die. When you build for continuity, your wealth becomes a platform. A foundation. A starting point that the next generation can build on instead of starting over.

This is not about being wealthy. You do not need millions to think generationally. You just need to shift from "What can I get?" to "What can I pass on?"

That shift is the difference between consumption and construction. Between living for today and designing for tomorrow. Between ownership and stewardship.

And once you see it, you cannot unsee it. Because every financial decision becomes a question: "Does this help or hurt what comes after me?"`,
        actionable: {
            title: "Design Your First Generational Asset",
            steps: [
                "Identify ONE thing you can build that will outlive you. A skill you teach your kids. A property that appreciates. An investment that compounds. A business that continues.",
                "Write down why this matters beyond your lifetime. What does it enable for the next generation?",
                "Start building it this quarter. Not perfectly. Just start. Generational wealth begins with generational thinking."
            ],
            example: "A father buys a duplex. Lives in one unit, rents the other. In 20 years, it's paid off. He passes it to his daughter. She now starts adulthood with passive income and a home. She didn't inherit money—she inherited a system. That's generational design."
        },
        reflection: "If you could leave one financial advantage to the next generation—not money, but a system, skill, or asset—what would it be and why?",
        gauge: 'ownership',
        priority: 'advanced'
    }
];

function Gauges({ awareness, navigation, ownership, mode }) {
    const opacity = mode === 'hidden' ? 'opacity-0' : mode === 'faint' ? 'opacity-20' : 'opacity-100';
    
    return (
        <div className={`fixed top-24 right-6 space-y-3 transition-opacity duration-500 ${opacity}`}>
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

export default function ProPillar1() {
    const [step, setStep] = useState(1);
    const [gauges, setGauges] = useState({ awareness: 0, navigation: 0, ownership: 0 });
    const [gaugeMode, setGaugeMode] = useState('hidden');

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

    useEffect(() => {
        if (user && progress === null) {
            base44.entities.UserProgress.create({ user_email: user.email }).then(() => {
                queryClient.invalidateQueries({ queryKey: ['userProgress'] });
            });
        }
    }, [user, progress, queryClient]);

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
            setGaugeMode('faint');
            setGauges({ awareness: 10, navigation: 0, ownership: 0 });
            setStep(4);
        } else if (step === 2) {
            setGauges({ awareness: 10, navigation: 10, ownership: 0 });
            setStep(3);
        } else if (step === 3) {
            setGauges({ awareness: 17, navigation: 17, ownership: 0 });
            setStep(4);
        } else if (step === 4) {
            setGauges({ awareness: 20, navigation: 17, ownership: 12 });
            setStep(5);
        } else if (step === 5) {
            setGauges({ awareness: 25, navigation: 20, ownership: 15 });
            setStep(6);
        } else if (step === 6) {
            setGauges({ awareness: 30, navigation: 25, ownership: 20 });
            setStep(7);
        } else if (step === 7) {
            setGaugeMode('hidden');
            setStep(8);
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
        // Step 1: Entry
        if (step === 1) {
            return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 text-center"
                >
                    <h1 className="text-3xl md:text-4xl font-light text-light mb-4">
                        Pillar 1: Personal Positioning
                    </h1>
                    <h2 className="text-2xl md:text-3xl text-golden font-light mb-8">
                        This Is Where Awareness Becomes Navigation
                    </h2>

                    <div className="space-y-6 text-lg md:text-xl text-muted leading-relaxed max-w-2xl mx-auto">
                        <p>You don't need more information.<br />You need a clearer position inside the system you're already living in.</p>
                        <p>This isn't about hype or shortcuts.<br />It isn't about chasing trends or trying to move faster than everyone else.<br />It's about understanding how money actually works—so your decisions stop being guesses and start becoming deliberate.</p>
                        <div className="bg-cosmic-navy-light border border-golden/30 rounded-2xl p-6 my-8">
                            <p className="text-light italic">
                                There comes a moment when this stops being about your life alone… and becomes about who comes after you.<br />
                                When the choices you make today are really for people you may never even meet, you know something is different.
                            </p>
                        </div>
                    </div>

                    <Button onClick={handleNext} className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-6 text-lg rounded-xl mt-8">
                        Begin Pillar 1
                    </Button>
                </motion.div>
            );
        }

        // Steps 2-7: Lessons
        if (step >= 2 && step <= 7) {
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
                            {step === 7 ? 'Continue' : 'Next'}
                        </Button>
                    </div>
                </motion.div>
            );
        }

        // Step 8: The Reveal
        if (step === 8) {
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
                        You are no longer answering from reaction.<br />
                        You are answering from structure.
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

        // Step 9: Gauge Animation
        if (step === 9) {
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
                            <p className="text-muted text-sm">You see how the system works.</p>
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
                            <p className="text-muted text-sm">You can move inside it with clarity.</p>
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
                            <p className="text-muted text-sm">You're thinking beyond yourself.</p>
                        </div>
                    </div>
                    
                    <Button onClick={handleNext} className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-5 rounded-xl mt-12">
                        Continue
                    </Button>
                </motion.div>
            );
        }

        // Step 10: Identity Moment
        if (step === 10) {
            return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 text-center"
                >
                    <h1 className="text-2xl md:text-3xl font-light text-light leading-relaxed max-w-3xl mx-auto">
                        You don't see this the way you used to.<br />
                        And when that happens, what you build stops being just about you.
                    </h1>
                    
                    <p className="text-lg text-muted max-w-2xl mx-auto">
                        This isn't about being better than anyone.<br />
                        It's about being the one in your family who finally understands the system.
                    </p>
                    
                    <Button onClick={handleNext} className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-5 rounded-xl mt-12">
                        Continue
                    </Button>
                </motion.div>
            );
        }

        // Step 11: Transition
        if (step === 11) {
            // Mark pillar as completed
            if (progress && !progress.pillar_1_completed) {
                updateProgressMutation.mutate({
                    pillar_1_completed: true
                });
            }

            return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 text-center py-20"
                >
                    <p className="text-2xl md:text-3xl font-light text-light leading-relaxed mb-12">
                        You've learned how to see.<br />
                        Next, you'll learn how to move.
                    </p>

                    <div className="flex flex-col gap-4 max-w-md mx-auto">
                        <Link to={createPageUrl('ProPillar2')}>
                            <Button className="w-full bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-5 rounded-xl">
                                Continue
                            </Button>
                        </Link>
                        <Link to={createPageUrl('ProDashboard')}>
                            <Button variant="outline" className="w-full border-cosmic hover:bg-cosmic-navy-light text-light px-8 py-5 rounded-xl">
                                Dashboard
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
                        to={createPageUrl('ProDashboard')}
                        className="text-muted hover:text-golden transition-colors flex items-center gap-2 text-sm mb-8"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Dashboard
                    </Link>
                )}
                
                <AnimatePresence mode="wait">
                    {renderContent()}
                </AnimatePresence>
            </div>
        </div>
    );
}