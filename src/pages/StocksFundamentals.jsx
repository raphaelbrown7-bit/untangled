import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowLeft, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const lessons = [
    {
        id: 1,
        title: "What Are Stocks?",
        content: `A stock represents ownership in a company. When you buy a stock, you own a tiny piece of that business.

If the company does well and becomes more valuable, your piece becomes more valuable. If the company struggles, your piece loses value.

Think of it like this: If a pizza restaurant has 100 shares, and you buy 1 share, you own 1% of that restaurant. If the restaurant grows and becomes worth more, your 1% is now worth more too.

Stocks are also called "equities" because they represent equity—ownership—in a company.

Companies issue stocks to raise money. Instead of borrowing from a bank, they sell pieces of the company to investors. Those investors (stock holders) now share in the company's success or failure.`,
        keyTakeaway: "Stocks = ownership in a company. You're not lending money—you're buying a piece of the business."
    },
    {
        id: 2,
        title: "Stock Market vs Stock Exchange",
        content: `The "stock market" is not a physical place. It's the entire system where stocks are bought and sold.

A "stock exchange" is a specific marketplace where trading happens. Think of it like the difference between "shopping" (the general activity) and "Target" (a specific store).

Major stock exchanges:
- NYSE (New York Stock Exchange): The largest in the world
- NASDAQ: Known for tech companies like Apple, Microsoft, Google
- Other exchanges exist globally (London, Tokyo, Hong Kong, etc.)

When you buy a stock through an app like Robinhood or Fidelity, you're accessing these exchanges through a broker. The broker connects you to the market.

Most trading today happens electronically in milliseconds. But the core concept remains: buyers and sellers meeting to exchange ownership.`,
        keyTakeaway: "The stock market is the system. Stock exchanges are the specific places where trades happen."
    },
    {
        id: 3,
        title: "How Stock Prices Work",
        content: `Stock prices are determined by supply and demand. Simple as that.

If more people want to buy a stock than sell it, the price goes up.
If more people want to sell than buy, the price goes down.

But what drives that demand?

Expectations about the future. People buy stocks because they believe the company will be worth more later. They sell because they think it will be worth less.

Those expectations are influenced by:
- Company earnings (profit reports)
- News and announcements
- Economic conditions
- Industry trends
- Market sentiment (how people feel about the market overall)

Important: Stock prices reflect perception, not always reality. A company can be doing well, but if investors lose confidence, the stock drops. The opposite is also true.

This is why you'll hear: "The market can remain irrational longer than you can remain solvent." Prices don't always make sense in the short term. But over the long term, they tend to reflect actual business performance.`,
        keyTakeaway: "Stock prices = supply and demand based on expectations about the future. Short-term: emotion. Long-term: fundamentals."
    },
    {
        id: 4,
        title: "Dividends vs Growth Stocks",
        content: `Not all stocks are the same. Two main categories:

**Dividend Stocks:**
Companies that pay regular cash to shareholders. Usually established, profitable companies (think Coca-Cola, Johnson & Johnson). They're not growing rapidly, but they're stable and profitable.

Dividend stocks provide income. You receive cash payments (quarterly, usually) just for holding the stock. Good for people who want regular income from investments.

**Growth Stocks:**
Companies reinvesting all profits back into the business to grow faster. Usually tech companies or young businesses (think Tesla, Amazon in early years). They don't pay dividends because they're focused on expansion.

Growth stocks provide potential for big price increases. You don't get cash now, but if the company grows massively, your shares could be worth much more.

Which is better? Depends on your goals:
- Need income now? Dividend stocks.
- Building wealth for the long term? Growth stocks might offer higher returns (but with more risk).

Many investors hold both.`,
        keyTakeaway: "Dividend stocks = regular income. Growth stocks = potential for big gains. Different tools for different goals."
    },
    {
        id: 5,
        title: "Index Funds vs Individual Stocks",
        content: `Buying individual stocks means you pick specific companies. High potential reward, but high risk. If you pick wrong, you lose money.

Index funds own hundreds or thousands of stocks at once. They track a market index like the S&P 500 (the 500 largest US companies).

Why index funds matter:

1. **Diversification:** One fund = exposure to hundreds of companies. If one fails, it barely affects you.

2. **Lower risk:** You're betting on the entire economy, not one company. Historically, the market goes up over time (despite short-term drops).

3. **Lower fees:** No need to pay analysts to pick stocks. Index funds just follow the index automatically.

4. **Better performance:** 90% of professional fund managers fail to beat index funds over 10+ years. Most people are better off buying the whole market than trying to pick winners.

Warren Buffett recommends index funds for most people. His advice: "Buy the S&P 500 and hold it forever."

Individual stock picking is a skill. Most people don't have the time, knowledge, or risk tolerance for it. Index funds solve that problem.`,
        keyTakeaway: "Index funds = owning the whole market with lower risk and fees. For most people, this beats trying to pick individual stocks."
    },
    {
        id: 6,
        title: "Bull Markets vs Bear Markets",
        content: `These terms describe the overall direction of the stock market:

**Bull Market:**
Prices are rising. Optimism is high. People are buying. The economy feels strong.

Why "bull"? Bulls attack by thrusting their horns upward.

Bull markets can last years. The longest in US history ran from 2009-2020 (after the 2008 crash).

**Bear Market:**
Prices are falling (usually 20% or more from recent highs). Pessimism dominates. People are selling. Fear spreads.

Why "bear"? Bears attack by swiping their paws downward.

Bear markets are shorter but more painful. The 2008 crash. The 2020 COVID crash. Both were bear markets.

What you need to know:

- Both are normal. Markets cycle between bulls and bears.
- Bear markets always end. Every major crash has been followed by recovery.
- The best investors don't panic during bears. They buy when others are fearful (Warren Buffett's strategy).

You can't avoid bear markets. But you can prepare for them by not overreacting when they happen.`,
        keyTakeaway: "Bull = rising prices, optimism. Bear = falling prices, fear. Both are normal. Long-term investors survive both."
    },
    {
        id: 7,
        title: "Essential Stock Terms",
        content: `**Market Cap:** The total value of a company's stock. Calculated as (stock price × total shares). Tells you how big a company is.
- Small cap: Under $2B
- Mid cap: $2B - $10B
- Large cap: Over $10B

**P/E Ratio (Price-to-Earnings):** How much you're paying for each dollar of profit. A P/E of 20 means you pay $20 for every $1 the company earns. Lower = potentially cheaper. Higher = potentially overpriced (or high growth expected).

**Volume:** How many shares are traded daily. High volume = more buyers and sellers, easier to trade.

**Volatility:** How much a stock's price swings. High volatility = big price changes (more risk). Low volatility = stable prices (less risk).

**Blue Chip Stocks:** Large, established, reliable companies. Think Coca-Cola, Microsoft, Walmart. Lower risk, steady growth.

**ETF (Exchange-Traded Fund):** Like an index fund, but trades like a stock. You can buy/sell anytime during the day. Most index funds are ETFs now.

**Ticker Symbol:** The abbreviation for a stock. AAPL = Apple. TSLA = Tesla. MSFT = Microsoft.

You don't need to memorize all this. But knowing these terms helps you understand what you're reading when you research stocks.`,
        keyTakeaway: "These are the basic terms you'll see everywhere. Understanding them removes confusion when researching investments."
    }
];

export default function StocksFundamentals() {
    const [currentLesson, setCurrentLesson] = useState(0);
    const [completedLessons, setCompletedLessons] = useState([]);

    const queryClient = useQueryClient();

    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try { return await base44.auth.me(); } catch { return null; }
        }
    });

    const { data: learningProfile } = useQuery({
        queryKey: ['learningProfile', user?.email],
        queryFn: async () => {
            const results = await base44.entities.UserLearningProfile.filter({ user_email: user.email });
            return results[0] || null;
        },
        enabled: !!user
    });

    const updateProfileMutation = useMutation({
        mutationFn: async (data) => {
            if (learningProfile) {
                return await base44.entities.UserLearningProfile.update(learningProfile.id, data);
            } else {
                return await base44.entities.UserLearningProfile.create({
                    user_email: user.email,
                    ...data
                });
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['learningProfile'] });
        }
    });

    const handleComplete = () => {
        if (!completedLessons.includes(currentLesson)) {
            const newCompleted = [...completedLessons, currentLesson];
            setCompletedLessons(newCompleted);

            // Track completion in learning profile
            if (newCompleted.length === lessons.length) {
                const completed = learningProfile?.completed_modules || [];
                if (!completed.includes('stocks_fundamentals')) {
                    updateProfileMutation.mutate({
                        completed_modules: [...completed, 'stocks_fundamentals']
                    });
                }
            }
        }

        if (currentLesson < lessons.length - 1) {
            setCurrentLesson(currentLesson + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const lesson = lessons[currentLesson];
    const progress = ((currentLesson + 1) / lessons.length) * 100;
    const isLastLesson = currentLesson === lessons.length - 1;
    const allCompleted = completedLessons.length === lessons.length;

    return (
        <div className="min-h-screen bg-cosmic-navy px-6 py-12 md:py-20">
            <div className="max-w-3xl mx-auto">
                <Link
                    to={createPageUrl('ProDashboard')}
                    className="text-muted hover:text-golden transition-colors flex items-center gap-2 text-sm mb-8"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Dashboard
                </Link>

                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <TrendingUp className="h-6 w-6 text-golden" />
                        <h1 className="text-2xl md:text-3xl font-light text-light">
                            Stock Market Fundamentals
                        </h1>
                    </div>
                    <div className="w-full h-2 bg-cosmic-navy-lighter rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-golden"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                    <p className="text-sm text-muted mt-2">
                        Lesson {currentLesson + 1} of {lessons.length}
                    </p>
                </div>

                <motion.div
                    key={currentLesson}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    <h2 className="text-xl md:text-2xl font-medium text-light">
                        {lesson.title}
                    </h2>

                    <div className="prose prose-invert max-w-none">
                        {lesson.content.split('\n\n').map((paragraph, idx) => (
                            <p key={idx} className="text-lg text-muted leading-relaxed mb-4">
                                {paragraph.split('\n').map((line, lineIdx) => (
                                    <span key={lineIdx}>
                                        {line.startsWith('**') && line.endsWith('**') ? (
                                            <strong className="text-light">{line.slice(2, -2)}</strong>
                                        ) : line.startsWith('**') ? (
                                            <strong className="text-light">{line.slice(2)}</strong>
                                        ) : line.startsWith('- ') ? (
                                            <span className="block ml-4">• {line.slice(2)}</span>
                                        ) : (
                                            line
                                        )}
                                        {lineIdx < paragraph.split('\n').length - 1 && <br />}
                                    </span>
                                ))}
                            </p>
                        ))}
                    </div>

                    <div className="p-4 rounded-xl bg-golden/10 border border-golden/20">
                        <p className="text-sm font-medium text-golden mb-1">Key Takeaway</p>
                        <p className="text-light">{lesson.keyTakeaway}</p>
                    </div>

                    <div className="flex justify-between items-center pt-6">
                        <Button
                            onClick={() => {
                                if (currentLesson > 0) {
                                    setCurrentLesson(currentLesson - 1);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }
                            }}
                            disabled={currentLesson === 0}
                            variant="outline"
                            className="border-cosmic hover:bg-cosmic-navy-light text-light"
                        >
                            Previous
                        </Button>
                        <Button
                            onClick={handleComplete}
                            className="bg-golden hover:bg-golden-dark text-cosmic-navy"
                        >
                            {isLastLesson ? 'Complete Module' : 'Next Lesson'}
                        </Button>
                    </div>

                    {allCompleted && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-8 p-6 rounded-2xl bg-golden/10 border border-golden/20 text-center"
                        >
                            <h3 className="text-xl font-medium text-golden mb-2">
                                Module Complete!
                            </h3>
                            <p className="text-muted mb-4">
                                You now understand the fundamentals of stock investing.
                            </p>
                            <Link to={createPageUrl('ProDashboard')}>
                                <Button className="bg-golden hover:bg-golden-dark text-cosmic-navy">
                                    Continue Your Journey
                                </Button>
                            </Link>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}