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
import CompoundingCalculator from '@/components/interactive/CompoundingCalculator';
import EmergencyFundCalculator from '@/components/interactive/EmergencyFundCalculator';

const lessons = [
    {
        title: 'Compounding Is Momentum',
        content: `Compounding is not about one big moment. It is about momentum that builds over time.

Most people think they need a breakthrough. A promotion. A windfall. Something that changes everything at once.

But wealth is not built that way.

It is built when small, consistent actions multiply. When what you add today grows tomorrow. When you do not have to restart the cycle every time you need stability.

This is the snowball effect. At first, it moves slowly. It does not feel dramatic. But over time, the momentum builds. And once it starts, it continues—even when you pause.

Think of it like a flywheel. The first push is the hardest. The second push is still difficult. But by the tenth push, the wheel has its own momentum. You are no longer starting from zero each time.

Most people give up after the first few pushes. They do not see dramatic results, so they assume it is not working. But compounding does not reveal itself early. It reveals itself over time.

This is why consistency beats intensity. A small action repeated consistently will always outperform a big action done once.

The math is simple: If you improve by just 1% each day for a year, you are not 365% better. You are 37 times better. Because each improvement builds on the last.

Compounding is not magic. It is structure that multiplies effort over time. And once you understand how it works, you stop chasing shortcuts and start building systems.`,
        actionable: {
            title: "Start a 1% Improvement System",
            steps: [
                "Pick ONE financial habit to improve by 1% each week. Not 50%. Just 1%. (Save 1% more, learn one new concept, reduce one expense.)",
                "Track it simply. A notebook, a spreadsheet, or your phone's notes app. Just write what you did.",
                "After 12 weeks, look back. You'll see the compounding in action—not from one big change, but from 12 small ones that built momentum."
            ],
            example: "If you save $50 this week and increase it by just 1% each week, you'll be saving $83/week by the end of the year. That's $3,700+ saved without feeling the strain of a massive cut all at once."
        },
        calculator: 'compounding',
        quiz: {
            question: "If you improve by 1% each day for a year, how much better are you by the end?",
            options: [
                "365% better (1% × 365 days)",
                "37 times better (compounding effect)",
                "About 3-4 times better",
                "Only marginally better"
            ],
            correctAnswer: "37 times better (compounding effect)",
            explanation: "Due to compounding, 1% daily improvement means you're multiplying (1.01^365 = 37.78), not adding. Each improvement builds on the last. This is why small, consistent actions outperform large sporadic ones."
        },
        gauge: 'awareness',
        priority: 'beginner'
    },
    {
        title: 'Patience Is the Real Strategy',
        content: `Most people think they need to catch the bottom or sell the top. But timing requires you to be right twice — when to get in and when to get out.

Patience only requires you to be right once: that this thing you believe in will matter more later than it does now.

One is a game of precision. The other is a game of conviction.

Timing is trying to jump on a moving train. Patience is buying a ticket and waiting at the station.

Markets do not take money from unintelligent people. They take it from the impatient and give it to the patient.

The person who panics during the boring phase sells to someone who was quietly waiting. The person who rushes in at the top buys from someone who was calmly exiting.

It is not about intelligence. It is about composure.

Here is what most people do not understand: The market rewards patience more than it rewards prediction. Because predicting the future is impossible. But waiting is simple.

Every market cycle has four phases: accumulation, growth, distribution, and decline. Most people only pay attention during growth and distribution—when prices are moving fast and everyone is talking about it.

But wealth is built during accumulation. When nothing is happening. When it feels boring. When most people have moved on.

This is the test. Can you hold through the boring phase? Can you resist the urge to do something when nothing is happening? Can you avoid panic when others are panicking?

The answer determines everything.

Patient people do not need perfect timing. They do not need to predict the next move. They just need to outlast the impatient.

And in the long run, that is always enough.`,
        actionable: {
            title: "Build Your Patience Muscle",
            steps: [
                "Identify one investment or decision you're tempted to change out of boredom or fear—not because the fundamentals changed.",
                "Write down why you made that decision originally. What was the 5-year thesis? Is that thesis still valid?",
                "Set a review date 90 days from now. Do not check, adjust, or panic before then. Let time do the work."
            ],
            example: "Bitcoin drops 40% in a month. Impatient people sell at a loss. Patient people who believed in the technology add to their position. Two years later, those who sold are still trying to time re-entry. Those who held are up 300%."
        },
        reflection: "Think of a time you acted impatiently with money and regretted it. What would have happened if you'd waited 90 days before acting?",
        gauge: 'awareness',
        priority: 'beginner'
    },
    {
        title: 'Preservation Is What Most Skip',
        content: `Most people focus on earning more. Very few focus on keeping what they earn.

This is why progress often feels fragile. Not because people are not working hard. But because the system they are building has holes in it.

Every time an unexpected cost appears, progress resets. The cycle starts over. And over time, that cycle becomes exhausting.

Preservation is not about being cheap. It is about plugging the leaks. About building a structure that can hold value when life changes.

Without preservation, compounding cannot happen. Because what you build today will not still be there tomorrow.

Preservation is the foundation. Without it, everything else becomes unstable.

Think about it this way: You can pour water into a bucket all day. But if there is a hole in the bottom, the bucket will never fill. Most people keep pouring harder instead of fixing the hole.

Preservation has three layers.

First layer: Emergency reserves. This is the buffer that keeps you from going backward when life happens. Most experts say 3-6 months of expenses. Start with one month. Then two. Build it slowly.

Second layer: Protection from inflation. Money sitting still loses value over time. Preservation means keeping your wealth in things that hold value or grow—assets, not just cash.

Third layer: Legal and structural protection. This means understanding what you own, how it is protected, and what happens if something goes wrong.

Most people never reach layer two because they never built layer one. They are too busy refilling the bucket to notice the hole.

Preservation is not exciting. It does not feel like progress. But it is the only reason progress can last.`,
        actionable: {
            title: "Build Your First Layer of Protection",
            steps: [
                "Calculate one month of your basic expenses (rent, food, utilities, insurance—nothing extra).",
                "Open a separate savings account. Label it 'Do Not Touch Fund.' Make it slightly annoying to access.",
                "Set up an automatic transfer of $50-$100/week into this account. Increase it by $10 every month. Forget it exists until you truly need it."
            ],
            example: "A $2,000 car repair used to wipe out your progress and go on a credit card. Now it comes from your buffer. You repair the car, life continues, and your compounding investments never get touched. That's preservation in action."
        },
        calculator: 'emergency',
        gauge: 'navigation',
        priority: 'intermediate'
    },
    {
        title: 'Why Most Progress Resets',
        content: `You have seen it happen. Someone works for years. Builds something. Makes progress. Then one unexpected event happens and everything unravels.

It is not because they were irresponsible. It is because their system was fragile.

Progress that depends entirely on nothing going wrong is not real progress. It is temporary stability waiting for disruption.

Real progress survives interruption. It accounts for the fact that life changes. That unexpected costs appear. That income can pause.

This is why preservation matters. Not to hoard. But to create buffers that allow momentum to continue when circumstances shift.

Without it, you are always one event away from starting over.

Here is the pattern:

Year 1: Someone saves $5,000. They feel good. They are building.
Year 2: The car breaks down. $3,000 repair. Back to $2,000.
Year 3: They save back to $6,000. Progress again.
Year 4: Medical emergency. $4,000 out of pocket. Back to $2,000.
Year 5: They are exhausted. Ten years of effort. Still at $2,000.

This is not a discipline problem. This is a structure problem.

The system has no shock absorbers. No buffer between life and progress. Every unexpected event resets the cycle. And over time, that becomes demoralizing.

Real progress requires three layers of protection:

Layer one: Emergency reserves that absorb shocks without touching growth assets.
Layer two: Insurance that transfers catastrophic risk away from your savings.
Layer three: Diversification that prevents any single event from destroying everything.

Without these layers, you are not building wealth. You are just temporarily holding money until the next disruption arrives.

Most people spend their entire lives in this reset loop. Not because they are bad with money. But because they never built the structure that allows progress to survive reality.`,
        actionable: {
            title: "Break the Reset Loop",
            steps: [
                "Track how many times you've 'started over' in the past 5 years. Identify the pattern (car repairs? medical? job loss?).",
                "Build a specific buffer for your most common disruption. Not a generic emergency fund—a targeted one.",
                "Once that buffer hits 3x your typical disruption cost, STOP touching it. Let it sit there protecting your real progress."
            ],
            example: "Your car always needs $2,000 in repairs every 2 years. Instead of pulling from savings each time, build a $6,000 'car fund.' When repairs hit, use that—not your investment accounts. Now progress can actually compound."
        },
        quiz: {
            question: "What's the main reason people's financial progress keeps resetting?",
            options: [
                "They don't earn enough money",
                "They lack discipline with spending",
                "They have no shock absorbers between life events and their growth assets",
                "They invest in the wrong things"
            ],
            correctAnswer: "They have no shock absorbers between life events and their growth assets",
            explanation: "The reset loop happens when unexpected costs force you to liquidate growth assets. Building targeted buffers (emergency funds, sinking funds) creates shock absorbers that let your investments compound uninterrupted."
        },
        gauge: 'navigation',
        priority: 'intermediate'
    },
    {
        title: 'Ownership Is the Lever',
        content: `Ownership is not about buying things. It is about participation.

When you own something that produces value, you are no longer trading only time for money. You are participating in a system that continues working beyond the hours you put in.

This is the difference between being dependent on one income stream and building something that holds value over time.

Ownership does not mean you stop working. It means what you build does not disappear the moment you pause.

Most people never reach this step. Not because they are irresponsible. But because they were never taught how ownership actually works.

Ownership is the lever that allows effort to multiply.

Think about the difference:

Employee: Trades 40 hours for a paycheck. Stops working, paycheck stops.
Owner: Builds a system once. It produces value indefinitely.

Renter: Pays $2,000/month forever. When they stop, they lose shelter.
Owner: Pays $2,000/month for 15 years. Then owns the asset. Payment stops, ownership remains.

Consumer: Spends money on things that depreciate immediately.
Owner: Deploys money into assets that appreciate over time.

This is not about being rich. This is about understanding that ownership creates optionality. It gives you leverage. It allows one unit of effort to produce multiple units of return.

Most people never shift from earning to owning because they confuse ownership with consumption. They think owning a nice car is the same as owning an asset. It is not.

A car loses value the moment you drive it. That is consumption disguised as ownership.
A rental property gains value while producing income. That is true ownership.

Real ownership has three characteristics:

1. It produces value without requiring your constant time
2. It appreciates or maintains value over time
3. It can be passed on or sold for capital

If what you "own" does not meet these criteria, you are not an owner. You are a consumer with paperwork.

The goal is simple: Shift as much of your capital as possible from consumption into ownership. Not all at once. Gradually. Deliberately.

Because ownership is the only path to true financial independence.`,
        actionable: {
            title: "Make Your First Ownership Move",
            steps: [
                "Identify one expense you currently have that could be converted into ownership (rent → mortgage, subscription → one-time purchase, etc.).",
                "Calculate the long-term cost difference. Often ownership is cheaper over 5-10 years even with higher upfront cost.",
                "Start small. Buy one share of an index fund. One fraction of Bitcoin. One rental property. The amount matters less than the mindset shift."
            ],
            example: "You spend $50/month on music streaming ($600/year). Over 10 years, that's $6,000 gone. Or you could buy music files once for $500, own them forever, and invest the other $5,500. One is consumption, one is ownership."
        },
        reflection: "List three things you currently rent, lease, or subscribe to. Which one could you convert to ownership? What's stopping you?",
        gauge: 'ownership',
        priority: 'advanced'
    },
    {
        title: 'Why Families Lose Momentum',
        content: `Most families do not lose wealth because they were reckless. They lose it because something was missing in the structure.

When wealth is earned but not preserved, it disappears in one generation.
When it is preserved but not grown, it slowly erodes.
When it is grown but not transferred with knowledge, it resets.

This is why some families build stability that lasts, while others start over every generation.

The difference is not luck. It is structure.

Compounding builds momentum.
Preservation holds it.
Ownership creates continuity.

When all three exist, wealth does not just survive. It grows across time.

Here is what happens in most families:

Generation 1: Works hard. Saves carefully. Builds $500k in assets.
Generation 2: Inherits the money but not the knowledge. Spends on lifestyle. Down to $200k.
Generation 3: Inherits debt and confusion. Starts from zero.

This pattern is so common there are sayings about it in every culture. But it is not inevitable.

The families who build lasting wealth do three things differently:

First: They separate the wealth from the person. They create structures—trusts, LLCs, family offices—that exist independently. So when the founder dies, the wealth does not die with them.

Second: They transfer knowledge before they transfer assets. They teach the next generation how to think about money. What the principles are. What patience looks like. What ownership means. They do not just hand over money. They hand over understanding.

Third: They design for simplicity. Complex systems die when the person who understands them dies. Simple systems can be maintained by anyone who understands the basics.

Most families fail at all three. They keep everything in the founder's name. They never teach the next generation. They build complexity that collapses under confusion.

And then they wonder why the wealth did not last.

Generational wealth is not about how much you accumulate. It is about how well you design the transfer. And that design starts now, not when you are gone.`,
        actionable: {
            title: "Start the Generational Transfer Now",
            steps: [
                "Schedule one 'money conversation' per quarter with your family. Talk about principles, not just numbers. Why do we invest? What's our risk tolerance?",
                "Create a simple 'family wealth map'—one page showing what you own, why you own it, and what the plan is.",
                "Give the next generation small ownership now. Let them manage $1,000. Make mistakes with small amounts so they learn before the stakes are high."
            ],
            example: "A father gives his 16-year-old daughter $1,000 to invest. She buys crypto, loses 50% in a crash, panics. He doesn't bail her out. She learns volatility with $500 at stake instead of $500,000 later. That's generational education."
        },
        quiz: {
            question: "Why do most families lose wealth across generations?",
            options: [
                "The next generation spends irresponsibly",
                "Assets don't appreciate fast enough",
                "They transfer assets without transferring understanding",
                "Estate taxes take everything"
            ],
            correctAnswer: "They transfer assets without transferring understanding",
            explanation: "Wealth without wisdom doesn't last. The next generation inherits accounts but not the philosophy, principles, or patience that built them. They make different decisions because they lack the context you had."
        },
        gauge: 'both',
        priority: 'advanced'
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

export default function ProPillar2() {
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
            setGauges({ awareness: 15, navigation: 0, ownership: 0 });
            setStep(2);
        } else if (step === 2) {
            setGauges({ awareness: 15, navigation: 15, ownership: 0 });
            setStep(3);
        } else if (step === 3) {
            setGauges({ awareness: 22, navigation: 22, ownership: 15 });
            setStep(4);
        } else if (step === 4) {
            setGauges({ awareness: 25, navigation: 25, ownership: 22 });
            setStep(5);
        } else if (step === 5) {
            setGauges({ awareness: 30, navigation: 30, ownership: 25 });
            setStep(6);
        } else if (step === 6) {
            setGauges({ awareness: 35, navigation: 35, ownership: 30 });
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
        if (step === 1) {
            return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 text-center"
                >
                    <h1 className="text-3xl md:text-4xl font-light text-light mb-4">
                        Pillar 2: Compounding, Preservation, and Ownership
                    </h1>
                    <h2 className="text-2xl md:text-3xl text-golden font-light mb-8">
                        This Is Where "Knowing" Becomes "Building"
                    </h2>
                    
                    <div className="space-y-6 text-lg md:text-xl text-muted leading-relaxed max-w-2xl mx-auto">
                        <p>Most people think the game is "make more."</p>
                        <p>The real game is "keep it, grow it, protect it."</p>
                    </div>
                    
                    <Button onClick={handleNext} className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-6 text-lg rounded-xl mt-8">
                        Begin Pillar 2
                    </Button>
                </motion.div>
            );
        }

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
                    
                    {lesson.calculator === 'compounding' && <CompoundingCalculator />}
                    {lesson.calculator === 'emergency' && <EmergencyFundCalculator />}
                    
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

        if (step === 8) {
            if (progress && !progress.pillar_2_completed) {
                updateProgressMutation.mutate({
                    pillar_2_completed: true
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
                        You're no longer thinking in single paychecks.<br />
                        You're thinking in engines, protection, and time.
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

        if (step === 10) {
            return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 text-center py-20"
                >
                    <p className="text-2xl md:text-3xl font-light text-light leading-relaxed mb-12">
                        You've learned the foundation.<br />
                        Next, you'll learn how to move strategically.
                    </p>
                    
                    <div className="flex flex-col gap-4 max-w-md mx-auto">
                        <Link to={createPageUrl('ProPillar3')}>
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
                        to={createPageUrl('ProPillar1')}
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