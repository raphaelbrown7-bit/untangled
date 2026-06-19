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
        title: 'Structure Outlives Motivation',
        content: `Motivation is powerful. It starts things. It creates momentum. But it does not last.

Life changes. Circumstances change. Energy fluctuates. And when motivation fades, only structure remains.

This is why systems matter more than feelings. A good system works even when you do not feel like working. It continues even when life gets complicated.

Most people try to rely on discipline. On willpower. On staying consistent. But consistency is exhausting when it depends entirely on you.

Structure removes that burden. It makes decisions automatic. It makes movement predictable. It removes the need to choose every time.

Motivation starts the process. Structure sustains it.

Think about breathing. You do not wake up every day and decide to breathe. You do not need motivation to keep your heart beating. These systems run automatically. They are structured into your biology.

Your financial life should work the same way.

When your paycheck arrives, you should not have to decide what to do with it. The structure decides. A percentage goes to foundation. A percentage goes to growth. A percentage goes to spending. Automatic. No willpower required.

When the market drops 30%, you should not have to decide whether to panic. The structure decides. You already determined your risk tolerance and your timeline. You already wrote down your rules. The system just executes.

This is what architecture means. You design the system once, when you are calm and clear. Then you let it run, even when you are tired, distracted, or emotional.

Most people fail not because they lack knowledge. They fail because they rely on making the right decision every single time. And no one can do that consistently.

Structure removes the need to be perfect. It makes success automatic.

Here is the key insight: Every decision you have to make repeatedly is a decision you should automate. Because eventually, you will make it when you are tired. Or scared. Or overconfident. And you will make it wrong.

But if the system makes the decision for you, there is no room for error.`,
        actionable: {
            title: "Automate Your Financial Operating System",
            steps: [
                "List every financial decision you make more than once a month (savings, investing, bill paying, etc.).",
                "For each one, create a rule: 'When X happens, I do Y.' Write it down.",
                "Set up automation for at least 3 of these. Direct deposit splits, automatic investments, scheduled transfers—remove your manual involvement."
            ],
            example: "Instead of deciding each month whether to save, set up: 'On payday, 20% goes to savings, 10% to investments, 70% to checking.' It happens whether you're motivated or not. Structure wins."
        },
        reflection: "List 3 financial decisions you make repeatedly. Which one drains the most mental energy? That's the first one to automate.",
        gauge: 'awareness',
        priority: 'beginner'
    },
    {
        title: 'Why the Crypto Ecosystem Exists',
        content: `Traditional finance is built on trust in institutions. Banks. Governments. Intermediaries.

For most of history, this worked. But 2008 revealed the fragility. Institutions that people trusted collapsed. Bailouts rewarded failure. And everyday people paid the price.

Crypto emerged as an alternative architecture. Not built on trust in institutions, but on cryptographic proof and transparent code.

Bitcoin showed that money could exist without a central authority. Ethereum showed that contracts could execute without intermediaries. The ecosystem grew from there.

This is not about replacing everything overnight. It is about creating options. About building systems that do not depend on trusting the same institutions that caused the crisis.

Think of it like having a backup generator. You hope the power grid works. But if it fails, you are not left in the dark.

Here is what most people miss about crypto:

It is not about getting rich quick. It is about having options when centralized systems fail.

In 2008, banks froze accounts. Governments printed money. Savings lost value overnight. People who thought they were safe discovered they were not. Because their security depended entirely on institutions keeping promises.

Crypto offers a different model:

Your Bitcoin cannot be frozen by a bank. Because there is no bank.
Your Ethereum cannot be inflated by a government. Because there is no central authority printing more.
Your wallet cannot be shut down by a company. Because you hold the keys.

This is not theoretical. In countries with currency collapse, crypto is the difference between preserving wealth and watching it evaporate. In countries with authoritarian regimes, crypto is the difference between having financial freedom and having none.

For people in stable countries, this sounds extreme. But financial stability is not permanent. History shows that trust-based systems eventually fail. The question is not if, but when.

Crypto is not a replacement for traditional finance. It is a hedge against its failure. A parallel system that works when the main system does not.

You do not need to believe everything will collapse. You just need to acknowledge that it could. And plan accordingly.

That is what diversification into crypto provides: optionality when centralized systems stop working.`,
        actionable: {
            title: "Build Your Crypto Foundation",
            steps: [
                "Allocate 5-10% of your portfolio to crypto. Not for speculation—for systemic hedge. Set it and ignore it for 5+ years.",
                "Learn self-custody basics. Buy a hardware wallet. Move at least some holdings off exchanges. Practice securing your own keys.",
                "Document your access. Write down seed phrases, store them securely (NOT digitally), and tell someone you trust where they are."
            ],
            example: "A person keeps 100% in traditional banks. Their country's currency collapses. Banks limit withdrawals. They lose 80% of purchasing power overnight. Someone with 10% in Bitcoin preserved that portion. Diversification is insurance."
        },
        quiz: {
            question: "What is the primary purpose of holding crypto in a diversified portfolio?",
            options: [
                "To get rich quick from price appreciation",
                "As a hedge against centralized system failure",
                "To day trade for short-term profits",
                "To replace all traditional investments"
            ],
            correctAnswer: "As a hedge against centralized system failure",
            explanation: "Crypto's primary value in a portfolio is as insurance against centralized system failures—bank freezes, currency devaluation, institutional collapse. It's not about speculation; it's about having options when traditional systems fail."
        },
        gauge: 'awareness',
        priority: 'intermediate'
    },
    {
        title: 'Design Before You Optimize',
        content: `Most people try to optimize before they have built anything worth optimizing.

They look for the best investment. The highest return. The lowest fee. The perfect strategy.

But optimization without structure is just noise.

You cannot optimize what does not exist. You cannot improve what is not clear. And you cannot refine what was never designed in the first place.

Design comes first. Clarity comes first. Understanding what each part is meant to do comes first.

Only then does optimization matter.

This is why most people struggle. Not because they lack knowledge. But because they skipped the step that makes knowledge useful.

Here is a simple example:

Person A spends six months researching the best index fund. They compare expense ratios, historical returns, tax efficiency. They finally pick the perfect fund. But they only invest $100 because they never built a system for consistent contributions. They optimized the wrong thing.

Person B picks a decent index fund in ten minutes. It is not perfect, but it is good enough. Then they spend the next six months building a system that automatically invests $500 every month. They optimized for behavior, not perfection.

After five years, who has more wealth?

Person B. By a massive margin. Because optimization without structure is just intellectual masturbation. It feels productive, but it produces nothing.

The order matters:

First: Design the system. What are you trying to build? What is the purpose of each part? What are the rules?

Second: Build the infrastructure. Automate the inputs. Create the feedback loops. Remove the friction.

Third: Optimize. Now that the system is running, make it more efficient. Lower fees. Better allocation. Smarter tax strategy.

Most people start at step three and wonder why nothing works. They have optimized a system that does not exist.

Design is about answering the question: "What is this supposed to do?"

Optimization is about answering: "How can it do that better?"

You cannot answer the second question until you have answered the first.`,
        actionable: {
            title: "Design Your Wealth Architecture",
            steps: [
                "Draw three boxes on paper: Foundation, Growth, Legacy. Write what each box is FOR (safety, compounding, continuity).",
                "For each box, write one simple rule about how money enters and exits (e.g., 'Growth box: money enters monthly, exits only after 10 years').",
                "Implement the design with whatever tools you have now. Don't optimize yet. Just make it real. Refine it in 6 months after you see how it actually works."
            ],
            example: "A business owner designs: Foundation = 6 months cash in high-yield savings. Growth = 60% stocks, 40% crypto, rebalanced quarterly. Legacy = whole life insurance + revocable trust. Simple design. Now she can optimize each piece over time."
        },
        quiz: {
            question: "Why should you design before you optimize?",
            options: [
                "Because designing is easier than optimizing",
                "You can't optimize what doesn't exist yet",
                "Optimization is not important",
                "Design takes less time"
            ],
            correctAnswer: "You can't optimize what doesn't exist yet",
            explanation: "Optimization without structure is just noise. You need to build a working system first, understand its purpose, and see how it functions before you can meaningfully improve it. Design creates the foundation; optimization refines it."
        },
        gauge: 'navigation',
        priority: 'beginner'
    },
    {
        title: 'Decentralization as a Design Principle',
        content: `Centralization is efficient. One bank. One database. One point of control. When it works, it works smoothly.

But centralization creates single points of failure. If the bank closes, you lose access. If the government seizes assets, you have no recourse. If the system breaks, everyone breaks with it.

Decentralization trades some efficiency for resilience. No single point can fail and take down the whole system. No single authority can unilaterally change the rules.

In crypto, this means your Bitcoin wallet does not depend on one company staying in business. Your assets are not frozen because one institution made a decision.

This is why decentralization matters in architecture. Not because it is perfect. But because it removes fragility that centralized systems cannot avoid.

Think about centralized vs decentralized systems:

Centralized: All roads lead to Rome. Efficient when Rome functions. Catastrophic when Rome falls.
Decentralized: Multiple paths to multiple destinations. Less efficient. But no single failure point destroys everything.

The 2008 financial crisis was a centralization failure. A few banks made bad decisions. Because everything was interconnected through those banks, the entire system nearly collapsed.

Bitcoin was created in direct response to this. Its first block contained a message: "Chancellor on brink of second bailout for banks." It was designed to prevent that kind of centralized failure.

Decentralization means:

No single institution can freeze your account.
No single government can print more supply and devalue your holdings.
No single company controls access to the network.
No single point of failure can destroy the system.

This comes with tradeoffs. Decentralized systems are slower. Less convenient. Harder to use. You cannot call customer service when something goes wrong.

But they are resilient. And in a world where centralized systems repeatedly fail, resilience matters more than convenience.

Your personal architecture should have decentralized elements:

Multiple banks, not one.
Multiple income streams, not one job.
Multiple jurisdictions if possible.
Multiple custody solutions for assets.

Not because centralization is evil. But because centralization is fragile. And fragility is expensive in the long run.`,
        actionable: {
            title: "Decentralize Your Single Points of Failure",
            steps: [
                "List every financial dependency you have on a single institution (one bank, one employer, one exchange, one broker).",
                "Pick the most critical one and add redundancy. Open a second bank account. Create a side income stream. Use a second crypto exchange.",
                "Set a rule: No single entity controls more than 60% of any category in your life."
            ],
            example: "Someone keeps 100% of their crypto on Coinbase. Coinbase gets hacked or goes bankrupt. They lose everything. With 50% self-custodied and 50% split across 2 exchanges, no single failure destroys them. That's decentralized design."
        },
        reflection: "What is your biggest single point of failure right now? If that one institution, employer, or system failed tomorrow, how catastrophic would it be?",
        gauge: 'navigation',
        priority: 'advanced'
    },
    {
        title: 'Your System Must Fit Your Life',
        content: `The best system in the world is useless if it does not fit your life.

You can study the strategies of the wealthy. You can follow the playbooks of experts. You can replicate what worked for someone else.

But if it does not align with your responsibilities, your timeline, your risk tolerance, and your life circumstances, it will not work.

This is not about lowering standards. It is about building something sustainable.

A system that requires constant attention will fail when life gets busy.
A system that requires perfect conditions will fail when conditions change.
A system that does not account for your actual life will fail when reality arrives.

The goal is not perfection. The goal is fit.

Here is the mistake most people make:

They find a strategy that worked for someone else and try to copy it exactly. A billionaire's portfolio. A YouTuber's investment plan. An expert's complex tax strategy.

But that strategy was designed for a different life. Different resources. Different risk tolerance. Different timeline.

When you copy it without adaptation, you inherit their strategy but not their circumstances. And then it fails. Not because the strategy was bad. But because it did not fit.

Your system must account for:

Your income stability: Can you survive volatility or do you need liquidity?
Your time availability: Can you actively manage or do you need automation?
Your risk tolerance: Can you handle 50% drawdowns or do you panic sell?
Your knowledge level: Can you understand complex instruments or do you need simplicity?
Your life stage: Are you building, preserving, or transferring?

A 25-year-old with high income and no dependents can take massive risks. A 55-year-old with a family and retirement approaching cannot. Same strategy for both is insane.

The right system is not the most sophisticated. It is the one you can actually execute and maintain through real life conditions.

Simple beats complex if simple is sustainable.`,
        actionable: {
            title: "Design for Your Actual Life",
            steps: [
                "List your real constraints: income stability, time availability, stress tolerance, knowledge level, family obligations.",
                "Audit your current system. Does it require constant monitoring? Does it demand time you don't have? Does it assume conditions you don't have?",
                "Simplify until it fits. Cut anything that requires perfection to work. Build for reality, not ideal circumstances."
            ],
            example: "A single parent with 2 jobs tries day trading. They miss key moves because they're working. They lose money. They switch to monthly auto-investing in index funds. Lower returns? Maybe. But sustainable? Yes. Fit matters more than theory."
        },
        quiz: {
            question: "What makes a financial system 'good'?",
            options: [
                "The highest possible returns",
                "The most sophisticated strategies",
                "One you can actually execute and maintain through real life",
                "What worked for successful investors"
            ],
            correctAnswer: "One you can actually execute and maintain through real life",
            explanation: "A system that doesn't fit your life will fail regardless of its theoretical merit. The best system is one that accounts for your actual constraints—time, knowledge, risk tolerance, life stage—and can survive reality."
        },
        gauge: 'both',
        priority: 'intermediate'
    },
    {
        title: 'Self-Custody and True Ownership',
        content: `When you deposit money in a bank, you do not own it. You own a claim on the bank's promise to give it back.

This works—until it does not. Bank runs happen. Accounts freeze. Institutions fail.

In crypto, self-custody means you hold the private keys. No one can freeze your access. No institution stands between you and your assets.

This comes with responsibility. If you lose your keys, no customer service can recover them. But it also means no one can take it from you without your consent.

"Not your keys, not your coins" is not just a slogan. It is the core principle of true ownership in a digital age.

This is why understanding custody matters. Not because everyone should self-custody everything. But because you should understand the difference between holding an asset and holding a claim on someone else's promise.

Here is what most people do not realize:

When you have $10,000 in a bank account, you do not have $10,000. You have an IOU from the bank. The bank has your money. They lend it out. They invest it. They pay you a tiny portion of the returns.

If everyone went to withdraw at once, the bank could not pay. They do not have all the money. This is called fractional reserve banking. It is legal. But it is fragile.

When you have Bitcoin in self-custody, you have the actual asset. No one else can access it. No one can freeze it. No one can inflate it. No one stands between you and ownership.

This is true ownership.

But it comes with responsibility:

You must secure your seed phrase. If you lose it, your funds are gone forever.
You must protect against theft. If someone gets your keys, your funds are gone.
You must remember your access. There is no password reset button.

This terrifies most people. They prefer the illusion of safety through institutions. And for small amounts, that is fine.

But for significant wealth, you must ask: Am I willing to trade true ownership for convenience? Am I willing to trust institutions with something I cannot afford to lose?

The right answer depends on your risk tolerance and technical capability. But the important thing is understanding the tradeoff. Not just accepting the default.

Self-custody is not for everyone. But everyone should understand what they are giving up when they choose custodial solutions.`,
        actionable: {
            title: "Practice Self-Custody with Small Amounts",
            steps: [
                "Buy a hardware wallet (Ledger, Trezor, etc.). Cost: $50-150. This is your tuition for learning true ownership.",
                "Transfer a SMALL amount of crypto to it ($100-500). Not life-changing money. Learning money.",
                "Practice the full cycle: send, receive, backup seed phrase, recovery. Master this before moving significant funds."
            ],
            example: "Someone puts $50k in Bitcoin on an exchange without understanding custody. Exchange gets hacked. Funds gone. No recourse. If they'd practiced self-custody with $100 first, they'd have learned the process before the stakes were high."
        },
        reflection: "Do you truly own your assets, or do you own a promise from an institution to return them? What would happen if that institution disappeared tomorrow?",
        gauge: 'ownership',
        priority: 'advanced'
    },
    {
        title: 'From Ownership to Stewardship',
        content: `Ownership is about you. Stewardship is about what continues after you.

At first, the goal is survival. Then stability. Then growth. Then ownership.

But at some point, the question changes.

It stops being about what you can build in your lifetime. It becomes about what continues when you are no longer here.

This is when you stop being an owner. And start being a steward.

A steward does not just hold wealth. A steward prepares it to transfer. A steward builds systems that make sense to the next generation. A steward ensures that what was built does not disappear.

This is not about being wealthy. This is about being responsible.

The shift happens quietly.

You are managing your portfolio. Making decisions. Building wealth. And then one day you realize: This is not just mine anymore. This is for my children. Or my grandchildren. Or my community.

That realization changes everything.

An owner asks: How can I grow this?
A steward asks: How can this outlast me?

An owner optimizes for maximum return.
A steward optimizes for continuity.

An owner thinks in years.
A steward thinks in generations.

Stewardship means:

Documenting everything. Not just what you own, but why you own it. The strategy. The philosophy. The lessons learned.
Simplifying structures. Because complexity dies with the person who created it. Simple systems can be maintained by anyone.
Educating beneficiaries. Teaching them how to think, not just what to do. Principles over tactics.
Building for resilience. Assuming that conditions will change. That the next generation will face challenges you cannot predict.

Most people die with their wealth held tightly. They controlled everything. Understood everything. Managed everything.

And when they die, the system collapses. Because no one else understood it. No one else was prepared to maintain it.

Stewards build differently. They design for the handoff. They prepare others. They create systems that can survive without them.

This is not about giving up control. You can still make decisions. You can still benefit. But you are building something bigger than yourself.

That is stewardship.`,
        actionable: {
            title: "Shift from Ownership to Stewardship",
            steps: [
                "Reframe one major asset from 'mine' to 'ours.' Write down what this asset will enable for the next generation.",
                "Create a stewardship document: not a will, but a philosophy guide. Why did you build this? What principles matter? What should never be compromised?",
                "Involve the next generation now. Give them visibility into decisions. Let them see how you think about wealth, not just the results."
            ],
            example: "A grandfather transfers his rental property into a family LLC. His adult children are co-owners. They attend meetings, see the finances, learn maintenance. When he dies, they already know how to run it. Stewardship in action."
        },
        quiz: {
            question: "What's the difference between ownership and stewardship?",
            options: [
                "Stewardship means giving away control",
                "Ownership is about you; stewardship is about what continues after you",
                "They are the same thing",
                "Stewardship is only for wealthy people"
            ],
            correctAnswer: "Ownership is about you; stewardship is about what continues after you",
            explanation: "The shift from ownership to stewardship is about perspective. An owner asks 'How can I grow this?' A steward asks 'How can this outlast me?' You're no longer building for yourself—you're building a platform for the next generation."
        },
        gauge: 'ownership',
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

export default function ProPillar4() {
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
            setGauges({ awareness: 35, navigation: 25, ownership: 15 });
            setStep(4);
        } else if (step === 4) {
            setGauges({ awareness: 40, navigation: 35, ownership: 25 });
            setStep(5);
        } else if (step === 5) {
            setGauges({ awareness: 45, navigation: 40, ownership: 30 });
            setStep(6);
        } else if (step === 6) {
            setGauges({ awareness: 50, navigation: 45, ownership: 35 });
            setStep(7);
        } else if (step === 7) {
            setGauges({ awareness: 55, navigation: 50, ownership: 40 });
            setStep(8);
        } else if (step === 8) {
            setGaugeMode('hidden');
            setStep(9);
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
                        Pillar 4: Personal Architecture
                    </h1>
                    <h2 className="text-2xl md:text-3xl text-golden font-light mb-8">
                        This Is Where Strategy Becomes Structure
                    </h2>
                    
                    <Button onClick={handleNext} className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-6 text-lg rounded-xl mt-8">
                        Begin Pillar 4
                    </Button>
                </motion.div>
            );
        }

        if (step >= 2 && step <= 8) {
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
                            {step === 8 ? 'Continue' : 'Next'}
                        </Button>
                    </div>
                </motion.div>
            );
        }

        if (step === 9) {
            if (progress && !progress.pillar_4_completed) {
                updateProgressMutation.mutate({
                    pillar_4_completed: true
                });
            }
            return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    <h1 className="text-2xl md:text-3xl font-light text-light text-center mb-8">
                        Here Is How You Now See It
                    </h1>
                    
                    <p className="text-xl text-light text-center mt-8 italic">
                        You are no longer managing money.<br />
                        You are designing a system.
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

        if (step === 10) {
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

        if (step === 11) {
            return (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8 text-center py-20"
                >
                    <p className="text-2xl md:text-3xl font-light text-light leading-relaxed mb-12">
                        You understand how to design resilient systems.<br />
                        Next, you will learn how to ensure they outlast you.
                    </p>
                    
                    <div className="flex flex-col gap-4 max-w-md mx-auto">
                        <Link to={createPageUrl('ProPillar5')}>
                            <Button className="w-full bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-5 rounded-xl">
                                Continue to Pillar 5
                            </Button>
                        </Link>
                        <Link to={createPageUrl('ProDashboard')}>
                            <Button variant="outline" className="w-full border-cosmic hover:bg-cosmic-navy-light text-light px-8 py-5 rounded-xl">
                                Back to Dashboard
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
                        to={createPageUrl('ProPillar3')}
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