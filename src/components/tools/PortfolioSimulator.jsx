import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, Minus, AlertCircle } from 'lucide-react';

export default function PortfolioSimulator() {
    const [portfolio, setPortfolio] = useState({
        cash: 10000,
        stocks: 0,
        crypto: 0,
        realEstate: 0
    });

    const [marketScenario, setMarketScenario] = useState('stable');
    const [timeframe, setTimeframe] = useState(12); // months
    const [showInfo, setShowInfo] = useState(true);

    const total = portfolio.cash + portfolio.stocks + portfolio.crypto + portfolio.realEstate;

    // Market scenario impacts
    const scenarios = {
        bull: { stocks: 1.25, crypto: 1.50, realEstate: 1.10, cash: 1.0, label: 'Bull Market', color: 'green' },
        stable: { stocks: 1.05, crypto: 1.0, realEstate: 1.03, cash: 1.0, label: 'Stable', color: 'blue' },
        bear: { stocks: 0.80, crypto: 0.60, realEstate: 0.95, cash: 1.0, label: 'Bear Market', color: 'red' },
        volatile: { stocks: 0.90, crypto: 1.30, realEstate: 1.0, cash: 1.0, label: 'High Volatility', color: 'yellow' }
    };

    const currentScenario = scenarios[marketScenario];

    // Calculate projected values
    const projected = {
        cash: portfolio.cash * currentScenario.cash,
        stocks: portfolio.stocks * currentScenario.stocks,
        crypto: portfolio.crypto * currentScenario.crypto,
        realEstate: portfolio.realEstate * currentScenario.realEstate
    };

    const projectedTotal = projected.cash + projected.stocks + projected.crypto + projected.realEstate;
    const totalChange = projectedTotal - total;
    const changePercent = total > 0 ? ((totalChange / total) * 100).toFixed(1) : 0;

    const handleAllocationChange = (asset, value) => {
        setPortfolio(prev => ({ ...prev, [asset]: parseFloat(value) || 0 }));
    };

    const getAssetAllocation = (asset) => {
        return total > 0 ? ((portfolio[asset] / total) * 100).toFixed(1) : 0;
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-light text-light mb-3">Portfolio Simulator</h2>
                <p className="text-muted leading-relaxed">
                    Test how different allocations respond to market conditions. This helps you understand tradeoffs before making real decisions.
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
                                A simplified projection tool that estimates how your portfolio might perform under different market scenarios (bull, bear, stable, volatile).
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">What It's For:</div>
                            <div className="text-muted">
                                Helps you mentally prepare for market changes and stress-test your allocation before volatility hits—not predict the future.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">How to Use It:</div>
                            <div className="text-muted">
                                Input your current holdings across cash, stocks, crypto, and real estate. Select a market scenario and timeframe. The tool shows how your total value might change and which assets drive the outcome.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">Helpful Analogy:</div>
                            <div className="text-muted">
                                Think of this like a weather simulator for farmers. You can't control the weather, but seeing how different conditions affect your crops helps you plan irrigation, storage, and harvest timing. Same principle—different variables.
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

            <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Current Allocation */}
                <Card className="bg-cosmic-navy-light border-cosmic">
                    <CardHeader>
                        <CardTitle className="text-lg text-light">Your Allocation</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="text-sm text-muted mb-2 block">Cash & Savings</label>
                            <Input
                                type="number"
                                value={portfolio.cash}
                                onChange={(e) => handleAllocationChange('cash', e.target.value)}
                                className="bg-cosmic-navy-lighter border-cosmic text-light"
                            />
                            <p className="text-xs text-muted mt-1">{getAssetAllocation('cash')}% of total</p>
                        </div>
                        <div>
                            <label className="text-sm text-muted mb-2 block">Stocks & ETFs</label>
                            <Input
                                type="number"
                                value={portfolio.stocks}
                                onChange={(e) => handleAllocationChange('stocks', e.target.value)}
                                className="bg-cosmic-navy-lighter border-cosmic text-light"
                            />
                            <p className="text-xs text-muted mt-1">{getAssetAllocation('stocks')}% of total</p>
                        </div>
                        <div>
                            <label className="text-sm text-muted mb-2 block">Crypto</label>
                            <Input
                                type="number"
                                value={portfolio.crypto}
                                onChange={(e) => handleAllocationChange('crypto', e.target.value)}
                                className="bg-cosmic-navy-lighter border-cosmic text-light"
                            />
                            <p className="text-xs text-muted mt-1">{getAssetAllocation('crypto')}% of total</p>
                        </div>
                        <div>
                            <label className="text-sm text-muted mb-2 block">Real Estate</label>
                            <Input
                                type="number"
                                value={portfolio.realEstate}
                                onChange={(e) => handleAllocationChange('realEstate', e.target.value)}
                                className="bg-cosmic-navy-lighter border-cosmic text-light"
                            />
                            <p className="text-xs text-muted mt-1">{getAssetAllocation('realEstate')}% of total</p>
                        </div>
                        <div className="pt-4 border-t border-cosmic">
                            <p className="text-light font-medium">Total: ${total.toLocaleString()}</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Market Scenario */}
                <Card className="bg-cosmic-navy-light border-cosmic">
                    <CardHeader>
                        <CardTitle className="text-lg text-light">Market Scenario</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="text-sm text-muted mb-3 block">Choose scenario</label>
                            <div className="space-y-2">
                                {Object.entries(scenarios).map(([key, scenario]) => (
                                    <button
                                        key={key}
                                        onClick={() => setMarketScenario(key)}
                                        className={`w-full text-left p-3 rounded-lg border transition-all ${
                                            marketScenario === key
                                                ? 'border-golden bg-golden/10 text-light'
                                                : 'border-cosmic bg-cosmic-navy-lighter text-muted hover:border-golden/50'
                                        }`}
                                    >
                                        {scenario.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="text-sm text-muted mb-3 block">
                                Timeframe: {timeframe} months
                            </label>
                            <Slider
                                value={[timeframe]}
                                onValueChange={(val) => setTimeframe(val[0])}
                                min={1}
                                max={60}
                                step={1}
                                className="mb-2"
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Results */}
            {total > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                >
                    <Card className={`border-2 ${
                        totalChange > 0 ? 'border-green-500/50 bg-green-500/5' :
                        totalChange < 0 ? 'border-red-500/50 bg-red-500/5' :
                        'border-blue-500/50 bg-blue-500/5'
                    }`}>
                        <CardContent className="pt-6">
                            <div className="text-center mb-4">
                                <div className="flex items-center justify-center gap-2 mb-2">
                                    {totalChange > 0 ? (
                                        <TrendingUp className="h-6 w-6 text-green-400" />
                                    ) : totalChange < 0 ? (
                                        <TrendingDown className="h-6 w-6 text-red-400" />
                                    ) : (
                                        <Minus className="h-6 w-6 text-blue-400" />
                                    )}
                                    <span className="text-4xl font-light text-light">
                                        {changePercent > 0 ? '+' : ''}{changePercent}%
                                    </span>
                                </div>
                                <p className="text-sm text-muted mb-3">
                                    Projected change in {currentScenario.label} over {timeframe} months
                                </p>
                                <div className="flex items-center justify-center gap-6 text-sm">
                                    <div>
                                        <p className="text-muted">Current</p>
                                        <p className="text-light font-medium">${total.toLocaleString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted">Projected</p>
                                        <p className="text-light font-medium">${projectedTotal.toLocaleString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted">Change</p>
                                        <p className={`font-medium ${totalChange > 0 ? 'text-green-400' : totalChange < 0 ? 'text-red-400' : 'text-blue-400'}`}>
                                            {totalChange > 0 ? '+' : ''}${totalChange.toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-cosmic-navy-light border-cosmic">
                        <CardHeader>
                            <CardTitle className="text-lg text-light">Asset Breakdown</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {Object.entries(projected).map(([asset, value]) => {
                                    const original = portfolio[asset];
                                    const change = value - original;
                                    const changePercent = original > 0 ? ((change / original) * 100).toFixed(1) : 0;
                                    
                                    return (
                                        <div key={asset} className="flex items-center justify-between p-3 rounded-lg bg-cosmic-navy-lighter">
                                            <div>
                                                <p className="text-light capitalize">{asset.replace(/([A-Z])/g, ' $1').trim()}</p>
                                                <p className="text-xs text-muted">${original.toLocaleString()} → ${value.toLocaleString()}</p>
                                            </div>
                                            <div className={`text-sm font-medium ${change > 0 ? 'text-green-400' : change < 0 ? 'text-red-400' : 'text-muted'}`}>
                                                {change > 0 ? '+' : ''}{changePercent}%
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-cosmic-navy-lighter border-cosmic">
                        <CardContent className="pt-6 flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-golden flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-xs text-muted italic">
                                    This is a simplified simulation. Real markets are complex and unpredictable. Use this to understand general tradeoffs, not to predict actual outcomes. No investment strategy eliminates risk.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            )}
        </div>
    );
}