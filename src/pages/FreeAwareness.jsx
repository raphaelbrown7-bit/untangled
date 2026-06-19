import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowLeft, Lock, CheckCircle, X } from 'lucide-react';
import GuestWelcomeGuide from '@/components/GuestWelcomeGuide';
import WisdomLayer from '@/components/learn/WisdomLayer';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const lessons = [
    {
        id: 1,
        title: 'You Were Taught How to Earn Money — Not How to Make It Work for You',
        content: `Most people grow up with a clear understanding of how to earn money. Show up. Do the work. Get paid. Repeat.

This is not wrong. Work is honorable. Effort matters. But somewhere along the way, the conversation stops.

No one teaches you what happens after the money arrives. How it should function. What it should do. Whether it should sit still or move. Whether it should just exist or multiply.

So most people default to the only model they know: earn it, hold it, spend it. And when it runs out, earn more.

This is survival. Not strategy.

Money is not just something you earn. It is something that can work. It can grow. It can produce. But only if you understand how.

The problem is not laziness. The problem is that most people were never shown the mechanics. They were taught how to be good employees, good earners, good spenders. But they were never taught how to make money function as a tool.

And because they do not know how it works, they assume it does not work for people like them. They assume wealth-building is for people born into it, or people with special knowledge, or people willing to take massive risks.

It is not. But you have to learn how the system actually works first.`
    },
    {
        id: 2,
        title: 'Why Working Hard Doesn\'t Always Mean Moving Forward',
        content: `You can work incredibly hard and still end up where you started.

This is not about laziness. It is not about discipline. It is about direction.

Imagine two people pushing a boulder. One pushes against a hill that slopes downward. One pushes down a corridor toward a summit. Same effort. Same consistency. One gets pulled back every time they pause. One builds momentum.

Financially, most people are pushing against a slope. They earn. They spend. They save a little. Then something happens—a car repair, a medical bill, a job change—and the progress resets.

This is not because they are bad with money. It is because their system does not preserve momentum. Effort does not compound. It just maintains.

The difference between effort and direction is this: effort is what you do. Direction is what your effort produces over time.

You can work hard in a system that constantly resets you. Or you can work hard in a system that builds. Same effort. Different structure. Completely different outcome.

Most people confuse the two. They think that if they just work harder, things will improve. And sometimes they do—temporarily. But without structural change, the cycle repeats.

This is why understanding systems matters. Not to avoid work. But to make sure your work actually moves you forward.`
    },
    {
        id: 3,
        title: 'How Systems Quietly Shape Outcomes',
        content: `You probably believe that outcomes are personal.

If you are struggling financially, you assume it is because you are not working smart enough. Or disciplined enough. Or making good choices.

But most outcomes are not personal. They are structural.

Every system—whether it is your family system, your work system, or the financial system—has rules. These rules are rarely written down. They are not taught in school. But they shape who wins and who does not.

Think about a game. Chess and checkers both have rules. In chess, bishops move diagonally. In checkers, pieces move differently. The same person can be brilliant at one and lost in the other. Not because they changed. Because the rules changed.

Financial systems work the same way. Depending on where you are positioned inside the system, effort produces different results. Some positions multiply effort. Some positions constantly reset it.

This is not about individual talent or worth. It is about understanding the rules of the game you are already playing, so you can stop being confused by the results.

Most people never ask: What are the rules here? How does this system actually reward people? What position am I in?

Awareness means seeing the structure, not just the surface.

Once you see it, you stop blaming yourself for outcomes that were never fully in your control. And you start making decisions based on how systems actually work—not how you wish they worked.`
    },
    {
        id: 4,
        title: 'Why Wanting Stability Isn\'t Greed',
        content: `There is a quiet shame around wanting financial security.

It gets dressed up in language like "ambition" or "hustle" when you want more. But when you want stability—when you want to know that unexpected expenses will not destroy you, or that your family will be okay—suddenly it sounds like greed. Like you should be grateful for what you have.

That is backwards.

Stability is not greed. Wanting to know that one medical bill will not reset everything you have built is not greed. Wanting to know your children will be okay if something happens to you is not greed. Wanting to think about something other than money for five minutes is not greed.

Stability is the foundation for everything else. You cannot think clearly when you are afraid. You cannot take risks when you are desperate. You cannot build when you are in constant survival mode.

And yes, some people are privileged enough to have stability handed to them. But that does not make wanting it greed. It makes it human.

The problem is not that you want stability. The problem is that the path to stability is rarely explained clearly. So most people assume it is impossible for them. They believe stability is only for people born into it, or people with special knowledge, or people willing to sacrifice everything.

It is not. But you have to understand how it actually works.

That is what comes next.`
    }
];

export default function FreeAwareness() {
    const [expandedCard, setExpandedCard] = useState(null);
    const [completedLessons, setCompletedLessons] = useState(new Set());
    const [showBridge, setShowBridge] = useState(false);
    const [welcomeDismissed, setWelcomeDismissed] = useState(false);

    const queryClient = useQueryClient();

    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try { return await base44.auth.me(); } catch { return null; }
        }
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
        if (progress?.baseline_answers?.freeAwareness) {
            const savedLessons = progress.baseline_answers.freeAwareness;
            const currentLessons = Array.from(completedLessons);
            
            // Only update if the arrays are actually different
            if (JSON.stringify(savedLessons.sort()) !== JSON.stringify(currentLessons.sort())) {
                setCompletedLessons(new Set(savedLessons));
            }
        }
    }, [progress?.baseline_answers?.freeAwareness]);

    const updateProgressMutation = useMutation({
        mutationFn: async (data) => {
            if (!progress?.id) return;
            return await base44.entities.UserProgress.update(progress.id, data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['userProgress'] });
        }
    });

    const handleCompleteLesson = (lessonId) => {
        const newCompleted = new Set(completedLessons);
        newCompleted.add(lessonId);
        setCompletedLessons(newCompleted);

        if (progress) {
            updateProgressMutation.mutate({
                baseline_answers: {
                    ...progress.baseline_answers,
                    freeAwareness: Array.from(newCompleted)
                }
            });
        }

        if (lessonId === 4) {
            setShowBridge(true);
        } else {
            setExpandedCard(null);
        }
    };

    const isLessonUnlocked = (lessonId) => {
        if (lessonId === 1) return true;
        return completedLessons.has(lessonId - 1);
    };

    const isLessonCompleted = (lessonId) => {
        return completedLessons.has(lessonId);
    };

    if (showBridge) {
        return (
            <div className="min-h-screen bg-cosmic-navy px-6 py-12 md:py-20">
                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8 text-center"
                    >
                        <h1 className="text-3xl md:text-4xl font-light text-light mb-8">
                            What Awareness Doesn't Give You Yet
                        </h1>

                        <div className="space-y-6 text-lg text-muted leading-relaxed max-w-2xl mx-auto text-left">
                            <p>
                                This section explains what money systems work. It does not teach you how to buy crypto.
                            </p>
                            
                            <p>
                                Awareness explains systems, not actions. Money is a tool, not a spending instruction.
                            </p>
                            
                            <p>
                                Awareness is the foundation. But understanding how something works is different from knowing what to do with that knowledge.
                            </p>
                            
                            <p className="text-light font-light text-xl pt-4">
                                That is Navigation.
                            </p>
                            
                            <p>
                                Navigation is about calm decision-making. About structure. About emotional regulation. About moving with intention, not reacting to fear.
                            </p>
                            
                            <p>
                                When you are ready, Navigation shows you how to build that.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 max-w-md mx-auto pt-8">
                            <Link to={createPageUrl('ChoosePlan')}>
                                <Button className="w-full bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-5 rounded-xl">
                                    Explore Pro
                                </Button>
                            </Link>
                            <Link to="/">
                                <Button
                                    variant="outline"
                                    className="w-full border-cosmic hover:bg-cosmic-navy-light text-light px-8 py-5 rounded-xl"
                                >
                                    Home
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-cosmic-navy px-6 py-12 md:py-20">
            <div className="max-w-3xl mx-auto">
                <Link
                    to={createPageUrl('ChoosePlan')}
                    className="text-muted hover:text-golden transition-colors flex items-center gap-2 text-sm mb-8"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                </Link>

                {/* ── Guest Welcome Guide (appears first inside free content) ── */}
                {!welcomeDismissed && (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8 relative"
                    >
                        <button
                            onClick={() => setWelcomeDismissed(true)}
                            className="absolute top-3 right-3 z-10 text-white/30 hover:text-white/70 transition-colors"
                            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                            <X size={16} />
                        </button>
                        <GuestWelcomeGuide embedded />
                    </motion.div>
                )}

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <h1 className="text-3xl md:text-4xl font-light text-light mb-4">
                        Awareness
                    </h1>
                    <p className="text-lg text-muted">
                        Understanding how money actually shapes your life.
                    </p>
                </motion.div>

                <div className="space-y-4">
                    <AnimatePresence>
                        {lessons.map((lesson, idx) => {
                            const isUnlocked = isLessonUnlocked(lesson.id);
                            const isCompleted = isLessonCompleted(lesson.id);
                            const isExpanded = expandedCard === lesson.id;

                            return (
                                <motion.div
                                    key={lesson.id}
                                    layout
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <motion.div
                                        onClick={() => isUnlocked && !isExpanded && setExpandedCard(lesson.id)}
                                        className={`rounded-2xl border transition-all ${
                                            isUnlocked && !isExpanded ? 'cursor-pointer' : ''
                                        } ${
                                            isUnlocked
                                                ? 'bg-cosmic-navy-light border-cosmic hover:border-golden/50'
                                                : 'bg-cosmic-navy-light/50 border-cosmic/30 opacity-60'
                                        } ${isExpanded ? 'border-golden' : ''} p-6`}
                                        layout
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4 flex-1">
                                                {isCompleted && (
                                                    <CheckCircle className="h-6 w-6 text-golden flex-shrink-0" />
                                                )}
                                                {!isCompleted && !isUnlocked && (
                                                    <Lock className="h-6 w-6 text-muted flex-shrink-0" />
                                                )}
                                                {!isCompleted && isUnlocked && (
                                                    <div className="h-6 w-6 rounded-full border-2 border-golden flex-shrink-0" />
                                                )}
                                                <div>
                                                    <h3 className="text-lg font-light text-light">
                                                        {lesson.title}
                                                    </h3>
                                                    {!isUnlocked && (
                                                        <p className="text-xs text-muted mt-1">
                                                            Complete lesson {lesson.id - 1} to unlock
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            {isCompleted && (
                                                <span className="text-xs text-golden uppercase tracking-wide">
                                                    Complete
                                                </span>
                                            )}
                                        </div>

                                        <AnimatePresence>
                                            {isExpanded && isUnlocked && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="mt-6 pt-6 border-t border-cosmic"
                                                >
                                                    <div className="prose prose-invert max-w-none">
                                                        {lesson.content.split('\n\n').map((paragraph, i) => (
                                                            <p
                                                                key={i}
                                                                className="text-muted text-base leading-relaxed mb-4"
                                                            >
                                                                {paragraph.trim()}
                                                            </p>
                                                        ))}
                                                    </div>
                                                    <WisdomLayer wisdomKey={`free_${lesson.id}`} />

                                                    <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-cosmic">
                                                        <Button
                                                            variant="outline"
                                                            onClick={() => setExpandedCard(null)}
                                                            className="border-cosmic text-muted hover:text-light"
                                                        >
                                                            Close
                                                        </Button>
                                                        {!isCompleted && (
                                                            <Button
                                                                onClick={() => handleCompleteLesson(lesson.id)}
                                                                className="bg-golden hover:bg-golden-dark text-cosmic-navy px-6"
                                                            >
                                                                Mark as Complete
                                                            </Button>
                                                        )}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}