import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Lock,
  Target,
  TrendingUp,
  Shield,
  Brain,
  Coins,
  Compass,
  Sparkles,
  ArrowRight,
  Zap,
  Layers,
  Trophy,
  Clock,
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { PersonalizationEngine } from '@/components/PersonalizationEngine';

const LESSONS = [
  {
    id: 1,
    title: 'Market Orientation',
    subtitle: 'Understand what the market is doing and why it matters.',
    tags: ['Market', 'Clarity'],
    stage: 'foundation',
    status: 'completed',
  },
  {
    id: 2,
    title: 'What Is Crypto?',
    subtitle: 'Learn what crypto is, why it exists, and how it works.',
    tags: ['Beginner', 'Crypto'],
    stage: 'foundation',
    status: 'completed',
  },
  {
    id: 3,
    title: 'How to Use Crypto in the Market',
    subtitle: 'Connect crypto, timing, and smart decision-making.',
    tags: ['Timing', 'Behavior'],
    stage: 'foundation',
    status: 'completed',
  },
  {
    id: 4,
    title: 'Risk & Protection',
    subtitle: 'Learn how to protect your money before you move.',
    tags: ['Risk', 'Protection'],
    stage: 'protection',
    status: 'completed',
  },
  {
    id: 5,
    title: 'Crypto Landscape',
    subtitle: 'Understand different crypto roles without memorizing everything.',
    tags: ['Coins', 'Categories'],
    stage: 'protection',
    status: 'completed',
  },
  {
    id: 6,
    title: 'Putting It All Together',
    subtitle: 'Use the system: market, asset, action, protection.',
    tags: ['System', 'Clarity'],
    stage: 'system',
    status: 'completed',
  },
  {
    id: 7,
    title: 'Build Your First Plan',
    subtitle: 'Turn understanding into a simple personal strategy.',
    tags: ['Plan', 'Structure'],
    stage: 'execution',
    status: 'completed',
  },
  {
    id: 8,
    title: 'Execute Without Emotion',
    subtitle: 'Master discipline. Follow your plan. Win in any market condition.',
    tags: ['Discipline', 'Execution', 'Mindset'],
    stage: 'execution',
    status: 'in_progress',
    progress: 67,
  },
  {
    id: 9,
    title: 'Manage Your Profits',
    subtitle: 'Protect what you earn. Grow what you keep.',
    tags: ['Profits', 'Capital'],
    stage: 'execution',
    status: 'available',
  },
  {
    id: 10,
    title: 'Avoid Scams & Bad Projects',
    subtitle: 'Spot red flags before they cost you money.',
    tags: ['Safety', 'Research'],
    stage: 'protection',
    status: 'available',
  },
  {
    id: 11,
    title: 'Think Long-Term',
    subtitle: 'Build wealth with patience, not pressure.',
    tags: ['Wealth', 'Patience'],
    stage: 'legacy',
    status: 'locked',
  },
  {
    id: 12,
    title: 'Build Generational Wealth',
    subtitle: 'Create something that outlives you.',
    tags: ['Legacy', 'Family'],
    stage: 'legacy',
    status: 'locked',
  },
];

const STAGES = [
  { id: 'foundation', label: 'Foundation', short: 'Start Here' },
  { id: 'system', label: 'System', short: 'Clarity Loop' },
  { id: 'execution', label: 'Execution', short: 'Plan & Act' },
  { id: 'protection', label: 'Protection', short: 'Stay Safe' },
  { id: 'legacy', label: 'Legacy', short: 'Long-Term' },
];

function MountainScene({ compact = false }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-950/30 via-transparent to-black/20" />
      <div className="absolute right-0 bottom-0 w-2/3 h-2/3 bg-[radial-gradient(circle_at_65%_55%,rgba(168,85,247,0.45),transparent_34%)]" />
      <div
        className={`absolute bottom-0 right-0 ${
          compact ? 'w-64 h-28' : 'w-full h-40'
        } opacity-90`}
      >
        <div className="absolute bottom-0 right-0 w-full h-24 bg-gradient-to-t from-purple-950/70 to-transparent" />
        <div className="absolute bottom-0 right-2 w-44 h-28 bg-purple-900/30 rotate-45 rounded-tl-[60%] blur-[1px]" />
        <div className="absolute bottom-0 right-28 w-44 h-32 bg-purple-700/25 rotate-45 rounded-tl-[60%] blur-[1px]" />
        <div className="absolute bottom-0 right-48 w-36 h-24 bg-purple-950/60 rotate-45 rounded-tl-[60%]" />
        <div className="absolute bottom-6 right-28 w-20 h-20 rounded-full bg-purple-400/25 blur-xl" />
      </div>
    </div>
  );
}

function ProgressRing({ value = 67 }) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative w-40 h-40 flex items-center justify-center">
      <svg className="absolute inset-0 rotate-[-90deg]" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="10"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="url(#learnGradient)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
        <defs>
          <linearGradient id="learnGradient" x1="0" x2="1">
            <stop offset="0%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
      </svg>
      <div className="text-center">
        <div className="text-4xl font-bold text-purple-300">{value}%</div>
        <div className="text-xs text-slate-400 mt-1">complete</div>
      </div>
    </div>
  );
}

function LessonStatus({ status, progress }) {
  if (status === 'completed') {
    return (
      <div className="flex items-center gap-2 text-green-400 text-sm">
        <CheckCircle2 className="h-4 w-4" />
        Completed
      </div>
    );
  }

  if (status === 'in_progress') {
    return (
      <div className="text-right">
        <div className="text-purple-300 text-sm mb-1">In Progress</div>
        <div className="text-slate-400 text-xs">{progress}%</div>
      </div>
    );
  }

  if (status === 'locked') {
    return (
      <div className="flex items-center gap-2 text-slate-500 text-sm">
        <Lock className="h-4 w-4" />
        Locked
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-blue-300 text-sm">
      <Circle className="h-4 w-4" />
      Available
    </div>
  );
}

function LessonCard({ lesson }) {
  const isLocked = lesson.status === 'locked';
  const isActive = lesson.status === 'in_progress';

  const content = (
    <motion.div
      whileHover={!isLocked ? { y: -2 } : undefined}
      className={`group relative rounded-2xl border p-4 transition-all ${
        isActive
          ? 'border-purple-500/40 bg-purple-950/20 shadow-[0_0_32px_rgba(139,92,246,0.14)]'
          : isLocked
          ? 'border-white/5 bg-white/[0.025] opacity-60'
          : 'border-white/10 bg-white/[0.035] hover:border-purple-400/30'
      }`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
            isActive
              ? 'border-purple-400/40 bg-purple-500/15 text-purple-300'
              : lesson.status === 'completed'
              ? 'border-green-400/30 bg-green-500/10 text-green-300'
              : isLocked
              ? 'border-white/10 bg-white/5 text-slate-500'
              : 'border-blue-400/25 bg-blue-500/10 text-blue-300'
          }`}
        >
          <span className="font-bold">{lesson.id}</span>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-slate-100 group-hover:text-purple-200 transition-colors">
            {lesson.title}
          </h3>
          <p className="text-sm text-slate-400 mt-1 leading-relaxed">
            {lesson.subtitle}
          </p>

          <div className="flex flex-wrap gap-2 mt-3">
            {lesson.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-300 border border-green-400/15"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="hidden sm:block">
          <LessonStatus status={lesson.status} progress={lesson.progress} />
        </div>

        {!isLocked && <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-purple-300" />}
      </div>

      <div className="sm:hidden mt-4">
        <LessonStatus status={lesson.status} progress={lesson.progress} />
      </div>
    </motion.div>
  );

  if (isLocked) return content;

  return (
    <Link to={`${createPageUrl('ProDashboard')}#learn`}>
      {content}
    </Link>
  );
}

export default function PersonalizedLearningPath({ learningProfile, progress }) {
  const [recommendations, setRecommendations] = useState([]);
  const [riskProfile, setRiskProfile] = useState('conservative');
  const [activeStage, setActiveStage] = useState('execution');

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const getNextPillar = (prog) => {
    const pillars = [
      { key: 'pillar_1_completed', title: 'Build Your Foundation', page: 'ProPillar1' },
      { key: 'pillar_2_completed', title: 'Compounding & Ownership', page: 'ProPillar2' },
      { key: 'pillar_3_completed', title: 'Strategic Movement', page: 'ProPillar3' },
      { key: 'pillar_4_completed', title: 'Personal Architecture', page: 'ProPillar4' },
      { key: 'pillar_5_completed', title: 'Continuity & Legacy', page: 'ProPillar5' },
    ];

    return pillars.find((p) => !prog[p.key]);
  };

  useEffect(() => {
    const loadRecommendations = async () => {
      if (!user?.email || !progress) return;

      try {
        const profile = await PersonalizationEngine.getUserProfile(user.email);
        const calculatedRisk = PersonalizationEngine.calculateRiskProfile(profile);
        setRiskProfile(calculatedRisk);

        const recs = [];
        const nextPillar = getNextPillar(progress);

        if (nextPillar) {
          recs.push({
            id: 'next-pillar',
            title: nextPillar.title,
            reason: 'Continue your learning journey',
            page: nextPillar.page,
            icon: TrendingUp,
            priority: 'high',
          });
        }

        if (
          learningProfile?.struggles?.includes('volatility') ||
          learningProfile?.struggles?.includes('risk')
        ) {
          recs.push({
            id: 'risk-tool',
            title: 'Risk Exposure Calculator',
            reason: 'Understand your current risk position',
            page: 'Tools',
            icon: Shield,
            priority: 'medium',
          });
        }

        if (learningProfile?.interests?.includes('crypto')) {
          recs.push({
            id: 'crypto-resources',
            title: 'Crypto Learning Resources',
            reason: 'Deepen your crypto knowledge',
            page: 'Resources',
            icon: BookOpen,
            priority: 'low',
          });
        }

        setRecommendations(recs);
      } catch (error) {
        console.error('Failed to load recommendations:', error);
      }
    };

    loadRecommendations();
  }, [user, progress, learningProfile]);

  if (!learningProfile || !progress) return null;

  const currentLesson = LESSONS.find((lesson) => lesson.status === 'in_progress') || LESSONS[7];
  const visibleLessons = LESSONS.filter((lesson) => lesson.stage === activeStage);
  const completedCount = LESSONS.filter((lesson) => lesson.status === 'completed').length;
  const overallProgress = Math.round(((completedCount + 0.67) / LESSONS.length) * 100);

  const riskBadgeColor = {
    conservative: 'bg-blue-500/15 text-blue-300 border-blue-400/20',
    moderate: 'bg-yellow-500/15 text-yellow-300 border-yellow-400/20',
    advanced: 'bg-green-500/15 text-green-300 border-green-400/20',
  }[riskProfile];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-10"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Continue Learning, Raphael 👋
          </h1>
          <p className="text-slate-400 mt-2 text-lg">
            Knowledge compounds. Master your edge.
          </p>
        </div>

        <div className={`w-fit px-4 py-2 rounded-full border text-sm ${riskBadgeColor}`}>
          {riskProfile.charAt(0).toUpperCase() + riskProfile.slice(1)} Profile
        </div>
      </div>

      {/* Current Lesson Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-purple-400/20 bg-[#10101A] shadow-[0_0_40px_rgba(139,92,246,0.12)]">
        <MountainScene />

        <div className="relative z-10 grid lg:grid-cols-[1fr_260px] gap-8 p-6 md:p-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-purple-400/30 bg-purple-500/10 text-purple-300 text-xs font-semibold uppercase tracking-widest">
              Current Lesson
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
              {currentLesson.title}
            </h2>

            <p className="text-slate-300 mt-3 max-w-xl leading-relaxed">
              {currentLesson.subtitle}
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
              {currentLesson.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-green-500/10 border border-green-400/20 text-green-300 text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-7">
              <Link to={`${createPageUrl('ProDashboard')}#learn`}>
                <button className="w-full sm:w-auto px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-all">
                  Continue Lesson
                </button>
              </Link>

              {recommendations[0] && (
                <Link to={createPageUrl(recommendations[0].page)}>
                  <button className="w-full sm:w-auto px-6 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200 transition-all">
                    Recommended Next
                  </button>
                </Link>
              )}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center">
            <div className="text-sm text-slate-400 mb-2">Lesson 8 of 12</div>
            <ProgressRing value={overallProgress} />
          </div>
        </div>
      </section>

      {/* Stage Tabs */}
      <section>
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {STAGES.map((stage) => {
            const active = activeStage === stage.id;
            const locked = stage.id === 'legacy';

            return (
              <button
                key={stage.id}
                onClick={() => setActiveStage(stage.id)}
                className={`min-w-[150px] rounded-2xl border px-4 py-4 text-left transition-all ${
                  active
                    ? 'border-purple-400/50 bg-purple-500/15 shadow-[0_0_22px_rgba(139,92,246,0.2)]'
                    : locked
                    ? 'border-white/5 bg-white/[0.025] opacity-60'
                    : 'border-white/10 bg-white/[0.035] hover:border-purple-400/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-slate-100 font-semibold">{stage.label}</span>
                  {locked && <Lock className="h-4 w-4 text-slate-500" />}
                </div>
                <p className="text-xs text-slate-400 mt-1">{stage.short}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Lesson List */}
      <section className="rounded-3xl border border-white/10 bg-[#10101A]/90 p-5 md:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div>
            <h2 className="text-xl font-bold text-purple-300">
              {STAGES.find((s) => s.id === activeStage)?.label} Lessons
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Follow the path one step at a time.
            </p>
          </div>

          <div className="min-w-[180px]">
            <div className="flex justify-between text-xs text-slate-400 mb-2">
              <span>{completedCount} of {LESSONS.length} completed</span>
              <span>{overallProgress}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-green-400 rounded-full"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {visibleLessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>

        <button
          onClick={() => setActiveStage('foundation')}
          className="w-full mt-5 rounded-2xl border border-purple-400/20 bg-purple-500/10 hover:bg-purple-500/15 p-4 text-left transition-all group"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-purple-200 font-semibold">View All Lessons</div>
              <div className="text-slate-400 text-sm mt-1">
                See the full learning system from foundation to legacy.
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-purple-300 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>
      </section>

      {/* Smart Learning System */}
      <section className="grid md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-green-400/15 bg-green-500/5 p-5">
          <Brain className="h-7 w-7 text-green-300 mb-3" />
          <h3 className="text-white font-semibold">Understand First</h3>
          <p className="text-slate-400 text-sm mt-2">
            Learn the market before you act in the market.
          </p>
        </div>

        <div className="rounded-2xl border border-blue-400/15 bg-blue-500/5 p-5">
          <Compass className="h-7 w-7 text-blue-300 mb-3" />
          <h3 className="text-white font-semibold">Move With Structure</h3>
          <p className="text-slate-400 text-sm mt-2">
            Use lessons to guide decisions, not emotion.
          </p>
        </div>

        <div className="rounded-2xl border border-yellow-400/15 bg-yellow-500/5 p-5">
          <Trophy className="h-7 w-7 text-yellow-300 mb-3" />
          <h3 className="text-white font-semibold">Build Long-Term</h3>
          <p className="text-slate-400 text-sm mt-2">
            Small disciplined steps become real confidence.
          </p>
        </div>
      </section>

      {/* Mindset Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-purple-400/20 bg-purple-950/20 p-6 md:p-8">
        <MountainScene compact />
        <div className="relative z-10 max-w-xl">
          <div className="flex items-center gap-2 text-purple-300 text-sm font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="h-4 w-4" />
            Remember
          </div>
          <p className="text-2xl md:text-3xl font-semibold text-white leading-snug">
            You are not behind. You are building clarity one lesson at a time.
          </p>
          <p className="text-slate-300 mt-4">
            Stay patient. Stay disciplined. Stay free.
          </p>
        </div>
      </section>
    </motion.div>
  );
}