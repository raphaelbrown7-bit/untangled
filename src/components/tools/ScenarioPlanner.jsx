import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, Target, AlertTriangle, CheckCircle2, TrendingDown } from 'lucide-react';

export default function ScenarioPlanner() {
    const [scenario, setScenario] = useState({
        goal: '',
        timeframe: '',
        currentSavings: '',
        monthlyIncome: '',
        monthlyExpenses: '',
        riskTolerance: 'moderate'
    });

    const [showPlan, setShowPlan] = useState(false);
    const [showInfo, setShowInfo] = useState(true);

    const handleChange = (field, value) => {
        setScenario(prev => ({ ...prev, [field]: value }));
    };

    const isComplete = scenario.goal && scenario.timeframe && scenario.currentSavings && 
                       scenario.monthlyIncome && scenario.monthlyExpenses;

    const monthlyDisposable = parseFloat(scenario.monthlyIncome || 0) - parseFloat(scenario.monthlyExpenses || 0);
    const timeframeMonths = parseInt(scenario.timeframe) * 12 || 0;
    const targetAmount = parseFloat(scenario.currentSavings || 0);

    const generatePlan = () => {
        const monthlySavingsNeeded = timeframeMonths > 0 ? 
            (targetAmount / timeframeMonths).toFixed(0) : 0;
        
        const savingsRate = monthlyDisposable > 0 ? 
            ((monthlySavingsNeeded / monthlyDisposable) * 100).toFixed(1) : 0;

        const isFeasible = parseFloat(monthlySavingsNeeded) <= monthlyDisposable;
        const emergencyFundNeeded = parseFloat(scenario.monthlyExpenses) * 6;
        const hasEmergencyFund = parseFloat(scenario.currentSavings) >= emergencyFundNeeded;

        return {
            monthlySavingsNeeded,
            savingsRate,
            isFeasible,
            emergencyFundNeeded,
            hasEmergencyFund,
            monthlyDisposable
        };
    };

    const plan = showPlan ? generatePlan() : null;

    const getRiskStrategy = () => {
        if (scenario.riskTolerance === 'conservative') {
            return {
                title: 'Conservative Approach',
                description: 'Focus on stability and capital preservation',
                suggestions: [
                    'Prioritize high-yield savings accounts',
                    'Consider treasury bonds or CDs',
                    'Avoid volatile assets until foundation is solid',
                    'Build 6-12 months emergency fund'
                ]
            };
        } else if (scenario.riskTolerance === 'moderate') {
            return {
                title: 'Balanced Approach',
                description: 'Mix of stability and growth potential',
                suggestions: [
                    'Split between savings and diversified index funds',
                    'Consider 60/40 stocks/bonds allocation',
                    'Small allocation to crypto (5-10%) if educated',
                    'Maintain 3-6 months emergency fund'
                ]
            };
        } else {
            return {
                title: 'Growth-Focused Approach',
                description: 'Higher risk tolerance for potential growth',
                suggestions: [
                    'Majority in diversified stock index funds',
                    'Consider crypto allocation (10-20%) if fully understood',
                    'Real estate investment if capital allows',
                    'Ensure 3 months emergency fund minimum'
                ]
            };
        }
    };

    const riskStrategy = showPlan ? getRiskStrategy() : null;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-light text-light mb-3">Financial Scenario Planner</h2>
                <p className="text-muted leading-relaxed">
                    Map out your financial goals and see what's realistic. This helps you understand the path, not guarantee the outcome.
                </p>
            </div>

            {showInfo && (
                <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-cosmic-navy-light rounded-xl p-6 border border-cosmic mb-6"
                >
                    <div className="flex items-start justify-between mb-4">
                        <h3 className="text-lg font-medium text-golden">What This Tool Does</h3>
                        <button 
                            onClick={() => setShowInfo(false)}
                            className="text-muted hover:text-light text-sm"
                        >
                            Hide
                        </button>
                    </div>
                    
                    <div className="space-y-4 text-sm">
                        <div>
                            <div className="text-light font-medium mb-1">Definition:</div>
                            <div className="text-muted">
                                A goal-based planning tool that reverse-engineers how much you need to save monthly to reach a specific financial target.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">What It's For:</div>
                            <div className="text-muted">
                                Turns vague aspirations ("I want to buy a house") into concrete, actionable numbers ("Save $1,200/month for 3 years"). Makes goals feel achievable.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">How to Use It:</div>
                            <div className="text-muted">
                                Define your goal (down payment, emergency fund, etc.), target amount, and timeframe. Add your income, expenses, and risk tolerance. The tool builds a personalized savings strategy and tells you if it's realistic.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">Helpful Analogy:</div>
                            <div className="text-muted">
                                Think of this like a GPS for financial goals. You enter your destination (goal) and starting point (current finances). The GPS calculates the route (monthly savings) and tells you if you need to adjust speed (increase income) or find a shorter path (reduce expenses).
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {!showInfo && (
                <button 
                    onClick={() => setShowInfo(true)}
                    className="text-sm text-golden hover:text-golden-light mb-4"
                >
                    Show tool explanation
                </button>
            )}

            {!showPlan ? (
                <div className="space-y-6">
                    <Card className="bg-cosmic-navy-light border-cosmic">
                        <CardHeader>
                            <CardTitle className="text-lg text-light">Your Goal</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="text-sm text-muted mb-2 block">What are you working towards?</label>
                                <Textarea
                                    placeholder="e.g., Save for a down payment, build emergency fund, invest for retirement..."
                                    value={scenario.goal}
                                    onChange={(e) => handleChange('goal', e.target.value)}
                                    className="bg-cosmic-navy-lighter border-cosmic text-light"
                                    rows={3}
                                />
                            </div>
                            <div>
                                <label className="text-sm text-muted mb-2 block">Target amount you need</label>
                                <Input
                                    type="number"
                                    placeholder="50000"
                                    value={scenario.currentSavings}
                                    onChange={(e) => handleChange('currentSavings', e.target.value)}
                                    className="bg-cosmic-navy-lighter border-cosmic text-light"
                                />
                            </div>
                            <div>
                                <label className="text-sm text-muted mb-2 block">Timeframe (years)</label>
                                <Input
                                    type="number"
                                    placeholder="5"
                                    value={scenario.timeframe}
                                    onChange={(e) => handleChange('timeframe', e.target.value)}
                                    className="bg-cosmic-navy-lighter border-cosmic text-light"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-cosmic-navy-light border-cosmic">
                        <CardHeader>
                            <CardTitle className="text-lg text-light">Your Current Situation</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="text-sm text-muted mb-2 block">Monthly income (after tax)</label>
                                <Input
                                    type="number"
                                    placeholder="5000"
                                    value={scenario.monthlyIncome}
                                    onChange={(e) => handleChange('monthlyIncome', e.target.value)}
                                    className="bg-cosmic-navy-lighter border-cosmic text-light"
                                />
                            </div>
                            <div>
                                <label className="text-sm text-muted mb-2 block">Monthly expenses</label>
                                <Input
                                    type="number"
                                    placeholder="3500"
                                    value={scenario.monthlyExpenses}
                                    onChange={(e) => handleChange('monthlyExpenses', e.target.value)}
                                    className="bg-cosmic-navy-lighter border-cosmic text-light"
                                />
                            </div>
                            {monthlyDisposable !== 0 && (
                                <div className="p-3 rounded-lg bg-cosmic-navy-lighter">
                                    <p className="text-sm text-muted">Monthly disposable income</p>
                                    <p className={`text-xl font-medium ${monthlyDisposable > 0 ? 'text-green-400' : 'text-red-400'}`}>
                                        ${monthlyDisposable.toLocaleString()}
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card className="bg-cosmic-navy-light border-cosmic">
                        <CardHeader>
                            <CardTitle className="text-lg text-light">Risk Tolerance</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                {['conservative', 'moderate', 'aggressive'].map((risk) => (
                                    <button
                                        key={risk}
                                        onClick={() => handleChange('riskTolerance', risk)}
                                        className={`w-full text-left p-4 rounded-xl border transition-all ${
                                            scenario.riskTolerance === risk
                                                ? 'border-golden bg-golden/10 text-light'
                                                : 'border-cosmic bg-cosmic-navy-lighter text-muted hover:border-golden/50'
                                        }`}
                                    >
                                        <span className="capitalize">{risk}</span>
                                    </button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {isComplete && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center"
                        >
                            <Button
                                onClick={() => setShowPlan(true)}
                                className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-6 text-lg"
                            >
                                Generate Plan
                            </Button>
                        </motion.div>
                    )}
                </div>
            ) : (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                >
                    <Card className="bg-cosmic-navy-light border-cosmic">
                        <CardHeader className="flex flex-row items-center gap-3">
                            <Target className="h-6 w-6 text-golden" />
                            <CardTitle className="text-xl text-light">Your Goal Plan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="mb-4 p-4 rounded-lg bg-cosmic-navy-lighter">
                                <p className="text-light leading-relaxed">{scenario.goal}</p>
                            </div>
                            <div className="grid md:grid-cols-3 gap-4">
                                <div className="text-center p-3 rounded-lg bg-cosmic-navy-lighter">
                                    <p className="text-sm text-muted mb-1">Target Amount</p>
                                    <p className="text-xl font-medium text-light">${parseFloat(scenario.currentSavings).toLocaleString()}</p>
                                </div>
                                <div className="text-center p-3 rounded-lg bg-cosmic-navy-lighter">
                                    <p className="text-sm text-muted mb-1">Timeframe</p>
                                    <p className="text-xl font-medium text-light">{scenario.timeframe} years</p>
                                </div>
                                <div className="text-center p-3 rounded-lg bg-cosmic-navy-lighter">
                                    <p className="text-sm text-muted mb-1">Monthly Savings Needed</p>
                                    <p className="text-xl font-medium text-golden">${plan.monthlySavingsNeeded}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className={`border-2 ${
                        plan.isFeasible ? 'border-green-500/50 bg-green-500/5' : 'border-red-500/50 bg-red-500/5'
                    }`}>
                        <CardContent className="pt-6">
                            <div className="flex items-start gap-3">
                                {plan.isFeasible ? (
                                    <CheckCircle2 className="h-6 w-6 text-green-400 flex-shrink-0" />
                                ) : (
                                    <AlertTriangle className="h-6 w-6 text-red-400 flex-shrink-0" />
                                )}
                                <div>
                                    <p className="text-light font-medium mb-2">
                                        {plan.isFeasible ? 'This goal appears achievable' : 'This timeline may be challenging'}
                                    </p>
                                    <p className="text-sm text-muted mb-3">
                                        {plan.isFeasible 
                                            ? `You'd need to save ${plan.savingsRate}% of your disposable income each month. This leaves room for flexibility and unexpected expenses.`
                                            : `This requires saving ${plan.savingsRate}% of your disposable income. Consider extending the timeframe, reducing the target, or finding ways to increase income.`
                                        }
                                    </p>
                                    {!plan.hasEmergencyFund && (
                                        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                                            <p className="text-sm text-yellow-200">
                                                ⚠️ Consider building a ${plan.emergencyFundNeeded.toLocaleString()} emergency fund (6 months expenses) before pursuing this goal.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {riskStrategy && (
                        <Card className="bg-cosmic-navy-light border-cosmic">
                            <CardHeader className="flex flex-row items-center gap-3">
                                <Lightbulb className="h-6 w-6 text-golden" />
                                <div>
                                    <CardTitle className="text-lg text-light">{riskStrategy.title}</CardTitle>
                                    <p className="text-sm text-muted">{riskStrategy.description}</p>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    {riskStrategy.suggestions.map((suggestion, idx) => (
                                        <div key={idx} className="flex items-start gap-2">
                                            <span className="text-golden mt-1">•</span>
                                            <span className="text-sm text-muted">{suggestion}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    <div className="flex gap-4">
                        <Button
                            variant="outline"
                            onClick={() => setShowPlan(false)}
                            className="flex-1 border-golden text-golden hover:bg-golden hover:text-cosmic-navy"
                        >
                            Edit Scenario
                        </Button>
                    </div>

                    <Card className="bg-cosmic-navy-lighter border-cosmic">
                        <CardContent className="pt-6 flex items-start gap-3">
                            <AlertTriangle className="h-5 w-5 text-golden flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-muted italic">
                                This is a planning tool, not a guarantee. Life is unpredictable—income changes, expenses fluctuate, markets move. Use this to understand general feasibility and adjust as circumstances change. Flexibility matters more than precision.
                            </p>
                        </CardContent>
                    </Card>
                </motion.div>
            )}
        </div>
    );
}