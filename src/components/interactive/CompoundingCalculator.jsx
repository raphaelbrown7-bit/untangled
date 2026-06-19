import { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Calculator } from 'lucide-react';

export default function CompoundingCalculator() {
    const [initial, setInitial] = useState(1000);
    const [monthly, setMonthly] = useState(100);
    const [years, setYears] = useState(10);
    const [rate, setRate] = useState(7);
    const [showInfo, setShowInfo] = useState(true);

    const calculateCompounding = () => {
        const monthlyRate = rate / 100 / 12;
        const months = years * 12;
        
        // Future value of initial investment
        const fvInitial = initial * Math.pow(1 + monthlyRate, months);
        
        // Future value of monthly contributions
        const fvMonthly = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
        
        const total = fvInitial + fvMonthly;
        const totalContributed = initial + (monthly * months);
        const earnings = total - totalContributed;
        
        return { total, totalContributed, earnings };
    };

    const result = calculateCompounding();

    return (
        <div className="my-8 p-6 rounded-2xl bg-cosmic-navy-light border border-cosmic">
            <div className="flex items-center gap-2 mb-4">
                <Calculator className="h-5 w-5 text-golden" />
                <h3 className="text-lg font-medium text-light">Compounding Calculator</h3>
            </div>

            {showInfo && (
                <div className="bg-cosmic-navy rounded-xl p-4 border border-cosmic mb-6">
                    <div className="flex items-start justify-between mb-3">
                        <h4 className="text-sm font-medium text-golden">What This Tool Does</h4>
                        <button 
                            onClick={() => setShowInfo(false)}
                            className="text-muted hover:text-light text-xs"
                        >
                            Hide
                        </button>
                    </div>
                    
                    <div className="space-y-3 text-xs">
                        <div>
                            <div className="text-light font-medium mb-1">Definition:</div>
                            <div className="text-muted">
                                Shows how consistent contributions plus reinvested returns can grow wealth exponentially over time.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">What It's For:</div>
                            <div className="text-muted">
                                Demonstrates the power of patience and regular investing—small amounts compound into significant growth.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">How to Use It:</div>
                            <div className="text-muted">
                                Enter your starting amount, monthly contributions, expected annual return, and time period. See how much you'll contribute versus how much growth compounds.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">Helpful Analogy:</div>
                            <div className="text-muted">
                                Like planting a tree. You water it consistently (monthly contributions), sunlight helps it grow (returns), and each year the tree grows not just taller, but thicker and stronger—growth builds on growth.
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {!showInfo && (
                <button 
                    onClick={() => setShowInfo(true)}
                    className="text-xs text-golden hover:text-golden-light mb-4"
                >
                    Show tool explanation
                </button>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                    <label className="text-sm text-muted mb-2 block">Initial Amount ($)</label>
                    <Input
                        type="number"
                        value={initial}
                        onChange={(e) => setInitial(Number(e.target.value))}
                        className="bg-cosmic-navy-lighter border-cosmic text-light"
                    />
                </div>
                <div>
                    <label className="text-sm text-muted mb-2 block">Monthly Contribution ($)</label>
                    <Input
                        type="number"
                        value={monthly}
                        onChange={(e) => setMonthly(Number(e.target.value))}
                        className="bg-cosmic-navy-lighter border-cosmic text-light"
                    />
                </div>
                <div>
                    <label className="text-sm text-muted mb-2 block">Time Period (years)</label>
                    <Input
                        type="number"
                        value={years}
                        onChange={(e) => setYears(Number(e.target.value))}
                        className="bg-cosmic-navy-lighter border-cosmic text-light"
                    />
                </div>
                <div>
                    <label className="text-sm text-muted mb-2 block">Annual Return Rate (%)</label>
                    <Input
                        type="number"
                        value={rate}
                        onChange={(e) => setRate(Number(e.target.value))}
                        className="bg-cosmic-navy-lighter border-cosmic text-light"
                    />
                </div>
            </div>

            <div className="space-y-3 p-4 rounded-xl bg-cosmic-navy-lighter">
                <div className="flex justify-between">
                    <span className="text-muted">Total Contributed:</span>
                    <span className="text-light font-medium">${result.totalContributed.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted">Investment Growth:</span>
                    <span className="text-golden font-medium">${result.earnings.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-cosmic">
                    <span className="text-light font-medium">Future Value:</span>
                    <span className="text-golden font-bold text-xl">${result.total.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                </div>
            </div>
        </div>
    );
}