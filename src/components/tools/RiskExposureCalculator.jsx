import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Info } from 'lucide-react';

export default function RiskExposureCalculator() {
    const [monthlyIncome, setMonthlyIncome] = useState('');
    const [cryptoValue, setCryptoValue] = useState('');
    const [totalSavings, setTotalSavings] = useState('');
    const [showInfo, setShowInfo] = useState(true);

    const income = parseFloat(monthlyIncome) || 0;
    const crypto = parseFloat(cryptoValue) || 0;
    const savings = parseFloat(totalSavings) || 0;

    // Calculate exposure percentage
    const exposurePercent = savings > 0 ? ((crypto / savings) * 100).toFixed(1) : 0;
    
    // Calculate months of income
    const monthsOfIncome = income > 0 ? (crypto / income).toFixed(1) : 0;

    // Risk assessment
    const getRiskLevel = () => {
        if (exposurePercent > 50) return { level: 'high', color: 'red', message: 'High concentration in volatile assets' };
        if (exposurePercent > 25) return { level: 'moderate', color: 'yellow', message: 'Moderate exposure to volatility' };
        if (exposurePercent > 10) return { level: 'balanced', color: 'blue', message: 'Balanced approach to risk' };
        return { level: 'conservative', color: 'green', message: 'Conservative allocation' };
    };

    const risk = getRiskLevel();
    const hasData = income > 0 && crypto > 0 && savings > 0;

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-light text-light mb-3">Risk Exposure Calculator</h2>
                <p className="text-muted leading-relaxed">
                    Understanding your exposure helps you see how much of your financial life is tied to volatile assets. No judgments—just awareness.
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
                                A measurement of how much of your wealth is in high-volatility assets like cryptocurrency, relative to your income and total savings.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">What It's For:</div>
                            <div className="text-muted">
                                Helps you see if you're over-exposed to price swings that could impact your financial stability or emotional peace.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">How to Use It:</div>
                            <div className="text-muted">
                                Enter your monthly income, current crypto value, and total savings. The tool calculates your exposure as percentages and shows you whether your risk level is conservative, balanced, or high.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">Helpful Analogy:</div>
                            <div className="text-muted">
                                Imagine your finances as a boat. Volatile assets are like cargo on the deck—valuable, but if too much is on top, the boat becomes unstable in rough waters. This tool shows you how much is on deck versus safely stored below.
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

            <Card className="bg-cosmic-navy-light border-cosmic mb-6">
                <CardHeader>
                    <CardTitle className="text-lg text-light">Your Numbers</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <label className="text-sm text-muted mb-2 block">Monthly income (after tax)</label>
                        <Input
                            type="number"
                            placeholder="5000"
                            value={monthlyIncome}
                            onChange={(e) => setMonthlyIncome(e.target.value)}
                            className="bg-cosmic-navy-lighter border-cosmic text-light"
                        />
                    </div>
                    <div>
                        <label className="text-sm text-muted mb-2 block">Current crypto value</label>
                        <Input
                            type="number"
                            placeholder="2000"
                            value={cryptoValue}
                            onChange={(e) => setCryptoValue(e.target.value)}
                            className="bg-cosmic-navy-lighter border-cosmic text-light"
                        />
                    </div>
                    <div>
                        <label className="text-sm text-muted mb-2 block">Total savings (including crypto)</label>
                        <Input
                            type="number"
                            placeholder="10000"
                            value={totalSavings}
                            onChange={(e) => setTotalSavings(e.target.value)}
                            className="bg-cosmic-navy-lighter border-cosmic text-light"
                        />
                    </div>
                </CardContent>
            </Card>

            {hasData && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                >
                    {/* Exposure Percentage */}
                    <Card className="bg-cosmic-navy-light border-cosmic">
                        <CardContent className="pt-6">
                            <div className="text-center mb-4">
                                <div className="text-5xl font-light text-golden mb-2">
                                    {exposurePercent}%
                                </div>
                                <p className="text-sm text-muted">of your savings in crypto</p>
                            </div>
                            <div className="w-full bg-cosmic-navy-lighter rounded-full h-3 overflow-hidden">
                                <div
                                    className={`h-full transition-all duration-500 ${
                                        risk.level === 'high' ? 'bg-red-500' :
                                        risk.level === 'moderate' ? 'bg-yellow-500' :
                                        risk.level === 'balanced' ? 'bg-blue-500' :
                                        'bg-green-500'
                                    }`}
                                    style={{ width: `${Math.min(exposurePercent, 100)}%` }}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Months of Income */}
                    <Card className="bg-cosmic-navy-light border-cosmic">
                        <CardContent className="pt-6">
                            <div className="flex items-start gap-3">
                                <Info className="h-5 w-5 text-golden flex-shrink-0 mt-1" />
                                <div>
                                    <p className="text-light font-medium mb-1">
                                        {monthsOfIncome} months of income
                                    </p>
                                    <p className="text-sm text-muted">
                                        This is how many months you'd need to work to replace your crypto holdings at your current income level.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Risk Assessment */}
                    <Card className={`border-2 ${
                        risk.level === 'high' ? 'border-red-500/50 bg-red-500/5' :
                        risk.level === 'moderate' ? 'border-yellow-500/50 bg-yellow-500/5' :
                        risk.level === 'balanced' ? 'border-blue-500/50 bg-blue-500/5' :
                        'border-green-500/50 bg-green-500/5'
                    }`}>
                        <CardContent className="pt-6">
                            <div className="flex items-start gap-3">
                                {risk.level === 'high' && <AlertTriangle className="h-5 w-5 text-red-400 flex-shrink-0 mt-1" />}
                                <div>
                                    <p className="text-light font-medium mb-2">{risk.message}</p>
                                    {risk.level === 'high' && (
                                        <p className="text-sm text-muted">
                                            When most of your savings are in volatile assets, price swings can feel overwhelming. Consider whether this exposure matches your comfort level and time horizon.
                                        </p>
                                    )}
                                    {risk.level === 'moderate' && (
                                        <p className="text-sm text-muted">
                                            You have meaningful exposure to crypto volatility. Make sure you understand how price movements could affect your overall financial picture.
                                        </p>
                                    )}
                                    {risk.level === 'balanced' && (
                                        <p className="text-sm text-muted">
                                            Your crypto allocation suggests you've thought about diversification. Continue learning to maintain perspective during volatility.
                                        </p>
                                    )}
                                    {risk.level === 'conservative' && (
                                        <p className="text-sm text-muted">
                                            Your allocation suggests a cautious approach. This can help you stay steady during market swings and learn without pressure.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-cosmic-navy-lighter border-cosmic">
                        <CardContent className="pt-6">
                            <p className="text-xs text-muted italic">
                                This calculator shows tradeoffs, not recommendations. Understanding your exposure helps you make decisions that fit your life and goals. Only you know what's right for your situation.
                            </p>
                        </CardContent>
                    </Card>
                </motion.div>
            )}
        </div>
    );
}