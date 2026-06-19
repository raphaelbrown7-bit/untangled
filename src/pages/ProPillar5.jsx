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

const screens = [
    {
        title: 'Why Continuity Matters',
        content: `Most people focus on building wealth. Very few think about what happens to it.

They work hard. They invest. They accumulate. But without continuity, wealth does not last.

History shows this clearly. Most wealth disappears within one or two generations. Not because people were lazy. But because systems were never designed to transfer.

Money without continuity becomes fragile. And fragile systems eventually fail.

This pillar is about preventing that failure.

There is a Chinese proverb: "Wealth does not pass three generations." The first generation builds it. The second generation maintains it. The third generation destroys it.

Why does this pattern repeat so consistently?

Because most people focus on accumulation, not preservation. They focus on ownership, not stewardship. They focus on control, not education.

When the person who built the system dies, the system dies with them. Because no one else understands how it works. No one else knows why decisions were made. No one else has the context that made the structure make sense.

And without that understanding, the next generation makes different decisions. They sell assets at the wrong time. They trust the wrong advisors. They spend principal instead of interest. Not because they are stupid. But because they were never taught.

Continuity is not about control from beyond the grave. It is about designing systems that are so clear, so simple, and so well-documented that the next generation can maintain them without you.

This requires three things:

Clarity: Everyone must understand what each part of the system is for.
Simplicity: Complexity dies with the person who created it.
Education: Knowledge must transfer, not just assets.

Without these, wealth becomes a burden. An inheritance that confuses more than it helps. A pile of assets that get liquidated at the worst possible time because no one knew what else to do.

Continuity is designed. It does not happen by accident.`,
        actionable: {
            title: "Document Your Financial System",
            steps: [
                "Create a simple one-page document: 'If I disappear tomorrow, here's what you need to know.'",
                "List every account, asset, and login. Describe what each is FOR and when it should/shouldn't be touched.",
                "Share this with one trusted person. Update it twice a year. This isn't morbid—it's responsible."
            ],
            example: "A parent dies unexpectedly. The family finds 8 bank accounts, 3 brokerage accounts, crypto on 2 exchanges, and no instructions. They liquidate everything out of fear, losing 60% in taxes and bad timing. One document could have prevented it all."
        }
    },
    {
        title: 'The Limits of Ownership',
        content: `Ownership thinking asks one question: "How much do I have?"

Continuity thinking asks a different one: "What survives me?"

Ownership focuses on control. Continuity focuses on preservation.

Ownership works when you are present. Continuity matters when you are not.

If a system only works because you are managing it, it is not a system — it is a dependency.

And dependencies break.

Most people build wealth around themselves. They are the center. They make every decision. They hold every password. They understand every strategy.

This feels like control. But it is actually fragility.

Because what happens when they are no longer there? Or when they are incapacitated? Or when they simply want to step back?

The system collapses. Because it was never a system. It was a person.

Continuity thinking flips this. It asks: "Can this work without me?"

Can someone else access the accounts?
Can someone else understand the strategy?
Can someone else execute the plan?

If the answer is no, you do not own a system. You own a dependency.

And here is the hard truth: Most people will experience a moment when they cannot manage their own affairs. Illness. Injury. Age. Burnout. It happens to everyone eventually.

If your financial life depends entirely on your constant involvement, you are one bad month away from chaos.

Continuity is not about giving up control. It is about designing systems that can function with or without you. That can be understood by others. That can be maintained when you are not there.

This is what the wealthy understand. They do not hold everything themselves. They create structures. Trusts. Entities. Clear succession plans. Not because they want less control. But because they want continuity to survive beyond control.

Ownership is about today. Continuity is about forever.`,
        actionable: {
            title: "Test Your System for Continuity",
            steps: [
                "Ask someone you trust to pretend you're incapacitated. Can they access what they need? Do they know what to do first?",
                "Identify every single-point-of-failure in your system. (Only you know the password, only you understand the strategy, only you manage it.)",
                "Fix ONE of these this month. Share a password vault. Write instructions. Add a co-trustee. Make yourself less critical to the system."
            ],
            example: "A founder built a $10M business. Only he had access to the bank accounts. He had a stroke. The business couldn't pay employees for 6 weeks while lawyers fought to access the funds. Continuity could have prevented all of it."
        }
    },
    {
        title: 'From Ownership to Stewardship',
        content: `Stewardship is not about having less control. It is about taking greater responsibility.

A steward does not just hold assets. A steward prepares them to be understood, protected, and passed on.

This means:
• Clear structure
• Clear access
• Clear intent

Stewardship ensures that what you build does not collapse under confusion, fear, or mismanagement.

This is not about being wealthy. This is about being responsible.

The shift from ownership to stewardship is subtle but profound.

An owner asks: "How do I maximize this for myself?"
A steward asks: "How do I preserve this for what comes next?"

An owner optimizes for today.
A steward designs for decades.

An owner holds tight.
A steward prepares to let go—gracefully, intentionally, with clarity.

Stewardship is not about self-sacrifice. You can still benefit. You can still make decisions. You can still enjoy what you built.

But stewardship adds a layer of responsibility. You are no longer building only for yourself. You are building something that others will inherit. And that changes how you design.

Stewards think in systems, not shortcuts.
Stewards think in education, not secrecy.
Stewards think in simplicity, not complexity.

Because a system that requires you to explain it in person will not survive. A system that only you understand will not transfer. A system built on complexity will collapse under confusion.

The best inheritance is not the biggest inheritance. It is the clearest inheritance.

Here is what this looks like in practice:

A steward does not just leave assets. They leave instructions. Context. Philosophy. The why behind the what.

A steward does not just invest. They teach the next generation how to think about investing. What the principles are. What the risks are. What patience looks like.

A steward does not just accumulate. They design for durability. For resilience. For continuity.

This is not about being perfect. This is about being intentional.

And that intentionality is what separates families who build generational wealth from families who lose it.`,
        actionable: {
            title: "Write Your Stewardship Letter",
            steps: [
                "Write a letter to whoever will inherit your system. Explain the philosophy, not just the assets. Why did you build it this way?",
                "Include: What each asset is for. What principles guided you. What mistakes you made and learned from.",
                "Store this with your estate documents. Update it annually. This is your values transfer, not just your wealth transfer."
            ],
            example: "'This Bitcoin is not for spending. It's for holding through cycles. I bought it in 2020 after studying it for 2 years. Don't panic sell it in a crash. That's when it's working.' Future you (or your heirs) will thank you for that context."
        }
    },
    {
        title: 'Continuity Is Designed — Not Assumed',
        content: `Many people believe continuity is handled by paperwork alone.

It is not.

Documents do not create continuity. Understanding does.

If the next generation does not understand the system, they cannot maintain it.

Continuity requires:
• Simplicity
• Education
• Intentional design

A system that cannot be explained clearly will not survive long-term.

Most people think a will is enough. They list assets. Assign beneficiaries. Sign documents. Done.

But paperwork does not transfer understanding. It transfers ownership.

And ownership without understanding leads to mistakes:

Assets sold at the wrong time.
Systems dismantled out of confusion.
Opportunities missed because no one knew they existed.

Real continuity requires three layers:

Layer one: Documentation. What do you own? Where is it? How is it accessed?

Layer two: Context. Why was it built this way? What is each piece for? What are the guiding principles?

Layer three: Education. How do you think about risk? What does patience look like? When should something be sold vs held?

Most families only do layer one. They document assets. But they never explain the thinking behind them.

So when the next generation inherits, they see numbers but not strategy. They see accounts but not philosophy. They see wealth but not wisdom.

And then they make different decisions. Not because they are wrong. But because they do not have the context you had.

Continuity is not about control from beyond the grave. It is about equipping the next generation to make good decisions with the system you leave them.

If you cannot explain your wealth structure in simple terms to someone who was not there when you built it, the structure is too complex. And complexity is the enemy of continuity.`,
        actionable: {
            title: "Build a Continuity Playbook",
            steps: [
                "Create three documents: Asset List (what you own), Philosophy Document (why you built it this way), Operating Manual (how to maintain it).",
                "Test it. Give these documents to your beneficiaries. Ask them to explain the system back to you. Fix any confusion.",
                "Update it annually. Systems change. Context changes. Your continuity plan must stay current or it becomes useless."
            ],
            example: "A business owner dies with 15 LLC entities. No one knows what each does. The family liquidates everything in confusion, losing millions in structure. One Operating Manual explaining 'Entity A is for real estate, Entity B is for operations' would have saved it all."
        },
        quiz: {
            question: "What creates real continuity across generations?",
            options: [
                "A detailed will listing all assets",
                "Large amounts of wealth",
                "Understanding—not just documentation",
                "Complex trusts and legal structures"
            ],
            correctAnswer: "Understanding—not just documentation",
            explanation: "Paperwork doesn't create continuity. Understanding does. If the next generation doesn't understand the system, they can't maintain it. You need three layers: documentation (what), context (why), and education (how to think)."
        },
        reflection: "If someone had to manage your finances tomorrow with zero explanation from you, could they? What would they misunderstand or do wrong?"
    },
    {
        title: 'Designing for the Handoff',
        content: `Every system eventually changes hands.

The question is whether that handoff is chaotic or controlled.

A strong continuity system:
• Minimizes confusion
• Reduces emotional decisions
• Prevents forced liquidation
• Preserves optionality

You are not just building for today's conditions. You are building for future uncertainty.

That is what resilience looks like across generations.

The handoff is the moment of maximum vulnerability.

Everything you built. Everything you planned. Everything you protected. It all transfers to someone else. And in that moment, mistakes happen.

Assets get liquidated to pay taxes that could have been avoided.
Investments get sold in panic because no one understood the strategy.
Structures get dissolved because they seemed too complicated.
Opportunities get missed because no one knew they existed.

This is not inevitable. It is the result of poor handoff design.

A strong handoff has four characteristics:

First: Clarity. Everyone knows what they are receiving, what it is for, and what the rules are. No ambiguity. No confusion.

Second: Liquidity. Enough accessible funds to handle immediate needs without forcing asset sales. This prevents panicked liquidation during grief.

Third: Guidance. Professional oversight (lawyer, accountant, advisor) who understands the system and can guide beneficiaries through decisions.

Fourth: Gradual transfer. Not a sudden dump of responsibility. Progressive involvement over time so beneficiaries are prepared before the full weight arrives.

Most handoffs fail because they dump everything at once, with minimal explanation, during a moment of maximum emotional stress.

That is a recipe for disaster.

Designing for the handoff means making it as simple and clear as possible. Writing instructions. Creating liquidity buffers. Involving professionals. Preparing beneficiaries gradually.

Not because you do not trust them. But because you want them to succeed.

The best inheritance is not the biggest. It is the one that transfers smoothly. With minimal stress. Maximum clarity. And zero forced decisions during grief.

That is what resilience across generations looks like.`,
        actionable: {
            title: "Design Your Handoff Protocol",
            steps: [
                "Create an 'Immediate Action Plan'—one page listing exactly what to do in the first 30 days after your death. Who to call. What accounts to access. What NOT to touch.",
                "Build a liquidity buffer specifically for transition costs (taxes, legal fees, living expenses for 6-12 months). This prevents forced asset sales.",
                "Schedule annual 'continuity meetings' with beneficiaries and your advisor. Practice the handoff while you're still here."
            ],
            example: "A founder dies suddenly. The family has no liquid funds. Estate taxes are due in 9 months. They're forced to sell the business at 40% discount to meet the deadline. A $2M liquidity fund would have prevented it. Handoff design matters."
        },
        quiz: {
            question: "What makes a wealth transfer fail most often?",
            options: [
                "Not enough assets to transfer",
                "High estate taxes",
                "Dumping everything at once during emotional crisis with no guidance",
                "Poor investment choices by heirs"
            ],
            correctAnswer: "Dumping everything at once during emotional crisis with no guidance",
            explanation: "Most handoffs fail because they dump complexity, assets, and decisions on beneficiaries during grief—the worst possible time. Strong handoffs have clarity, liquidity buffers, professional guidance, and gradual transfer of responsibility."
        },
        reflection: "Imagine you die tomorrow. Your family is grieving. They're handed your entire financial life with no explanation. What would they panic about first?"
    }
];



export default function ProPillar5() {
    const [step, setStep] = useState(1);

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
        setStep(step + 1);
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
                        Pillar 5: Continuity & Legacy
                    </h1>
                    <h2 className="text-2xl md:text-3xl text-golden font-light mb-8">
                        This Is Where What You Build Begins to Outlive You
                    </h2>
                    
                    <Button onClick={handleNext} className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-6 text-lg rounded-xl mt-8">
                        Begin Pillar 5
                    </Button>
                </motion.div>
            );
        }

        if (step >= 2 && step <= 6) {
            const screen = screens[step - 2];
            return (
                <motion.div
                    key={`screen-${step}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    <h1 className="text-2xl md:text-3xl font-light text-light text-center leading-relaxed mb-8">
                        {screen.title}
                    </h1>
                    
                    <div className="prose prose-invert max-w-none">
                        {screen.content.split('\n\n').map((paragraph, idx) => (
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
                    
                    {screen.actionable && (
                        <ActionableStep
                            title={screen.actionable.title}
                            steps={screen.actionable.steps}
                            example={screen.actionable.example}
                        />
                    )}
                    
                    {screen.quiz && (
                        <QuizQuestion
                            question={screen.quiz.question}
                            options={screen.quiz.options}
                            correctAnswer={screen.quiz.correctAnswer}
                            explanation={screen.quiz.explanation}
                        />
                    )}
                    
                    {screen.reflection && (
                        <ReflectionPrompt prompt={screen.reflection} />
                    )}
                    
                    <div className="flex justify-center items-center mt-12">
                        <Button onClick={handleNext} className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-5 rounded-xl">
                            Continue
                        </Button>
                    </div>
                </motion.div>
            );
        }

        if (step === 7) {
            return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 text-center"
                >
                    <h1 className="text-2xl md:text-3xl font-light text-light mb-8">
                        Here's How You Now See It
                    </h1>
                    
                    <div className="max-w-2xl mx-auto space-y-6">
                        <p className="text-xl text-light italic leading-relaxed">
                            You are no longer thinking in terms of ownership.<br />
                            You are thinking in terms of continuity.
                        </p>
                        
                        <p className="text-xl text-light italic leading-relaxed">
                            What you build is no longer measured only by growth.<br />
                            It is measured by durability.
                        </p>
                        
                        <p className="text-xl text-light italic leading-relaxed">
                            You are not just managing money.<br />
                            You are designing something that can outlast you.
                        </p>
                    </div>
                    
                    <div className="flex justify-center mt-12">
                        <Button onClick={handleNext} className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-5 rounded-xl">
                            Continue
                        </Button>
                    </div>
                </motion.div>
            );
        }

        if (step === 8) {
            if (progress && !progress.pillar_5_completed) {
                updateProgressMutation.mutate({
                    pillar_5_completed: true
                });
            }
            return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 text-center py-12"
                >
                    <h1 className="text-2xl md:text-3xl font-light text-light mb-8">
                        Pillar Complete
                    </h1>
                    
                    <div className="max-w-2xl mx-auto space-y-6">
                        <p className="text-lg text-muted leading-relaxed">
                            You have completed all five pillars.
                        </p>
                        
                        <p className="text-lg text-muted leading-relaxed">
                            You understand:<br />
                            • How money works<br />
                            • How systems fail<br />
                            • How crypto fits into the future<br />
                            • How to design resilient structures<br />
                            • And how to build for continuity beyond yourself
                        </p>
                        
                        <p className="text-xl text-golden font-light pt-6">
                            You now see what most never will.
                        </p>
                    </div>
                    
                    <div className="flex flex-col gap-3 max-w-md mx-auto pt-8">
                        <Link to={createPageUrl('ProDashboard')}>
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
            <div className="max-w-3xl mx-auto">
                {step === 1 && (
                    <Link
                        to={createPageUrl('ProPillar4')}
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