import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const lessons = [
    {
        id: 1,
        title: "What Is Real Estate Investing?",
        content: `Real estate investing means using property to build wealth. Unlike stocks (which are paper assets), real estate is physical—land and buildings you can see and touch.

There are two main ways real estate generates wealth:

**1. Appreciation:** The property increases in value over time. You buy a house for $300k. Ten years later, it's worth $450k. You gained $150k in equity.

**2. Cash Flow:** The property generates income. You buy a rental property. Tenants pay rent. After expenses (mortgage, maintenance, taxes), you keep the profit each month.

The best investments provide both: monthly income now and appreciation over time.

Real estate is different from other investments because you can live in it, rent it out, or use it for business. It's a tangible asset that serves multiple purposes.

Why people invest in real estate:
- Steady income from rent
- Tax benefits (depreciation, deductions)
- Hedge against inflation (rents and values rise with inflation)
- Leverage (you can control $300k of property with $60k down payment)`,
        keyTakeaway: "Real estate = physical assets that generate income (cash flow) and increase in value (appreciation) over time."
    },
    {
        id: 2,
        title: "Residential vs Commercial vs REITs",
        content: `**Residential Real Estate:**
Houses, apartments, condos where people live. This is what most investors start with.

Pros: Easier to understand. Always in demand (people always need housing). Lower entry cost.
Cons: More hands-on (dealing with tenants, maintenance). Can have vacancies.

**Commercial Real Estate:**
Office buildings, retail spaces, warehouses, hotels. Businesses rent these properties.

Pros: Higher returns. Longer leases (5-10 years). Tenants often handle maintenance.
Cons: Higher entry cost. More complex. Economy-dependent (businesses struggle in recessions).

**REITs (Real Estate Investment Trusts):**
Companies that own and manage real estate. You buy shares like stocks, but the company owns the buildings.

Pros: No landlord duties. Liquid (sell anytime like stocks). Diversified (company owns multiple properties). Low minimum investment.
Cons: No control. No leverage. Taxed differently than direct ownership.

Which is right?
- Want passive income with no work? REIT.
- Want control and leverage? Direct ownership (residential or commercial).
- Want the best returns? Usually direct ownership, but requires work.

Many investors do both: REITs in retirement accounts, direct ownership for hands-on investments.`,
        keyTakeaway: "Residential = homes. Commercial = businesses. REITs = stocks that own real estate. Different tools for different goals."
    },
    {
        id: 3,
        title: "How Leverage Works in Real Estate",
        content: `Leverage is real estate's superpower. It means using borrowed money to control more assets.

Example:
You have $50,000. You could buy $50,000 worth of stocks (no leverage).

Or you could buy a $250,000 rental property with a $50,000 down payment (20%). The bank lends you $200,000. You now control $250,000 of assets with $50,000.

If the property appreciates 5% in a year, it's worth $262,500. You gained $12,500 on your $50,000 investment. That's a 25% return on your money—not 5%.

This is leverage. Your returns are magnified because you're using other people's money (the bank's).

**But leverage cuts both ways:**

If the property drops 10% to $225,000, you lost $25,000. That's -50% on your $50,000 down payment.

Leverage amplifies gains AND losses. This is why 2008 was so devastating—people were over-leveraged (buying with only 5-10% down). When prices dropped, they owed more than the property was worth.

Safe leverage: 20-30% down payment. Conservative assumptions about income and expenses. Emergency reserves.

Dangerous leverage: Minimal down payment. Counting on everything going right. No cash buffer.

Used wisely, leverage is how ordinary people build extraordinary wealth in real estate. Used recklessly, it's how they lose everything.`,
        keyTakeaway: "Leverage = controlling more assets with less money. Magnifies gains and losses. Powerful tool when used carefully."
    },
    {
        id: 4,
        title: "Cash Flow vs Appreciation Strategy",
        content: `Two strategies dominate real estate investing:

**Cash Flow Strategy:**
Buy properties that generate positive monthly income after all expenses. Goal: consistent income now.

Target: $200-500+ per month per property after mortgage, taxes, insurance, maintenance, vacancies.

Good for: People who need income. Retirees. Those seeking financial freedom.

Markets: Usually lower-cost areas. Think Midwest, South. Property prices are lower, so rents cover the mortgage easily.

**Appreciation Strategy:**
Buy in high-growth markets. Properties may break even or lose money monthly, but they gain significant value over time.

Target: 5-10%+ annual appreciation. Sell later for big profits.

Good for: Long-term wealth building. People with other income sources who can cover negative cash flow.

Markets: Usually expensive cities. Think coastal areas, tech hubs. High prices mean rents don't cover costs, but values rise fast.

**Which is better?**

Neither. Different goals require different strategies.

- Need income now? Cash flow.
- Building long-term wealth? Can be either, but appreciation offers higher potential returns.
- Risk-averse? Cash flow is safer (you're not dependent on future appreciation).

Best case: Find properties with both positive cash flow AND appreciation potential. Rare, but they exist.`,
        keyTakeaway: "Cash flow = income now. Appreciation = wealth later. Choose based on your goals and timeline."
    },
    {
        id: 5,
        title: "The 1% Rule and Other Quick Metrics",
        content: `**The 1% Rule:**
Monthly rent should be at least 1% of purchase price.

Example: $200,000 property should rent for $2,000/month.

This is a quick filter. If a property doesn't meet 1%, it probably won't cash flow (though there are exceptions in appreciating markets).

**The 50% Rule:**
Assume 50% of rental income goes to expenses (not including mortgage).

Example: $2,000 rent = $1,000 to expenses, $1,000 to mortgage and profit.

Helps you quickly estimate cash flow without calculating every expense.

**Cap Rate (Capitalization Rate):**
Annual net income ÷ property value = cap rate

Example: Property worth $300k, generates $18k/year net income.
$18,000 ÷ $300,000 = 6% cap rate.

Higher cap rate = better return (but usually lower-quality area). Lower cap rate = lower return (but usually safer, appreciating area).

**Cash-on-Cash Return:**
Annual cash flow ÷ cash invested = return on your money

Example: You put $60k down. Property generates $6k/year after all expenses.
$6,000 ÷ $60,000 = 10% cash-on-cash return.

This tells you what you're earning on the money you actually put in.

These aren't perfect, but they let you quickly evaluate deals before doing deep analysis.`,
        keyTakeaway: "1% rule, 50% rule, cap rate, cash-on-cash—quick ways to screen deals before detailed analysis."
    },
    {
        id: 6,
        title: "Landlord Realities: What They Don't Tell You",
        content: `Real estate investing sounds passive. It's not.

**Reality #1: Tenants**
Most are fine. Some are nightmares. Late payments. Damage. Conflicts. Evictions. You'll deal with all of it.

Solution: Screen thoroughly. Require income verification. Check references. Use property managers (but they take 8-10% of rent).

**Reality #2: Maintenance**
Things break. Constantly. HVAC systems. Roofs. Plumbing. Appliances. Budget 1-2% of property value annually for maintenance. Some years it's nothing. Some years it's $10,000.

**Reality #3: Vacancies**
You'll have empty months. Tenant moves out. It takes 1-2 months to find a new one. Budget for this. Assume 8-10% vacancy rate annually.

**Reality #4: Hidden Costs**
Property taxes rise. Insurance increases. HOA fees go up. Special assessments happen. Your "profitable" property can become break-even if you don't plan for cost increases.

**Reality #5: Time**
Managing a property takes 5-10 hours/month if you do it yourself. Showings, maintenance calls, rent collection, paperwork.

Property managers reduce this but eat into profits.

**Is it worth it?**

Yes, if you understand these realities upfront. No, if you think it's truly passive income.

Successful landlords treat it like a business. They have systems. They budget conservatively. They don't panic when things go wrong—because things WILL go wrong.`,
        keyTakeaway: "Real estate investing is profitable but not passive. Budget for problems, screen tenants carefully, and treat it like a business."
    },
    {
        id: 7,
        title: "Essential Real Estate Terms",
        content: `**Equity:** The portion of the property you actually own. If your house is worth $300k and you owe $200k, you have $100k in equity.

**Amortization:** How your mortgage payment breaks down. Early payments are mostly interest. Later payments are mostly principal. Over time, you build equity faster.

**LTV (Loan-to-Value):** The percentage of the property's value that's financed. $200k loan on a $250k property = 80% LTV. Lower LTV = less risky for lender, better rates.

**NOI (Net Operating Income):** Total income minus operating expenses (not including mortgage). Used to calculate cap rate and evaluate profitability.

**Cash Flow:** What's left after ALL expenses including mortgage. The actual money in your pocket each month.

**Appreciation:** Increase in property value over time. Can be due to market forces, improvements you make, or neighborhood development.

**1031 Exchange:** Tax strategy. Sell a property and reinvest proceeds into another property within strict timelines. Defers capital gains taxes. Advanced strategy but powerful for building a portfolio.

**DTI (Debt-to-Income Ratio):** Lenders look at this. Your total monthly debt payments divided by gross monthly income. Most lenders want DTI below 43% to qualify for a mortgage.

**ARV (After Repair Value):** What a property will be worth after renovations. Used in house flipping to determine if a deal makes sense.

Understanding these terms is essential for analyzing deals and communicating with lenders, agents, and other investors.`,
        keyTakeaway: "These terms form the language of real estate investing. Master them to evaluate deals and communicate professionally."
    }
];

export default function RealEstateFundamentals() {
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
                if (!completed.includes('realestate_fundamentals')) {
                    updateProfileMutation.mutate({
                        completed_modules: [...completed, 'realestate_fundamentals']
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
                        <Home className="h-6 w-6 text-golden" />
                        <h1 className="text-2xl md:text-3xl font-light text-light">
                            Real Estate Fundamentals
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
                                        ) : line.endsWith('**') ? (
                                            <strong className="text-light">{line.slice(0, -2)}</strong>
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
                                You now understand the fundamentals of real estate investing.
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