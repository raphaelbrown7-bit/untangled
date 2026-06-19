import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Minus, TrendingUp, AlertCircle, PiggyBank } from 'lucide-react';

export default function NetWorthCalculator() {
    const [assets, setAssets] = useState([
        { id: 1, name: 'Checking Account', value: 0, category: 'cash' }
    ]);
    
    const [liabilities, setLiabilities] = useState([
        { id: 1, name: 'Credit Card', value: 0, category: 'debt' }
    ]);

    const [showInfo, setShowInfo] = useState(true);

    const addAsset = () => {
        setAssets([...assets, { id: Date.now(), name: '', value: 0, category: 'other' }]);
    };

    const addLiability = () => {
        setLiabilities([...liabilities, { id: Date.now(), name: '', value: 0, category: 'debt' }]);
    };

    const removeAsset = (id) => {
        setAssets(assets.filter(a => a.id !== id));
    };

    const removeLiability = (id) => {
        setLiabilities(liabilities.filter(l => l.id !== id));
    };

    const updateAsset = (id, field, value) => {
        setAssets(assets.map(a => a.id === id ? { ...a, [field]: value } : a));
    };

    const updateLiability = (id, field, value) => {
        setLiabilities(liabilities.map(l => l.id === id ? { ...l, [field]: value } : l));
    };

    const totalAssets = assets.reduce((sum, a) => sum + (parseFloat(a.value) || 0), 0);
    const totalLiabilities = liabilities.reduce((sum, l) => sum + (parseFloat(l.value) || 0), 0);
    const netWorth = totalAssets - totalLiabilities;

    const assetCategories = {
        cash: { label: 'Cash & Savings', color: 'green' },
        investments: { label: 'Investments', color: 'blue' },
        property: { label: 'Property', color: 'purple' },
        other: { label: 'Other Assets', color: 'yellow' }
    };

    const getCategoryTotal = (items, category) => {
        return items
            .filter(item => item.category === category)
            .reduce((sum, item) => sum + (parseFloat(item.value) || 0), 0);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-light text-light mb-3">Net Worth Calculator</h2>
                <p className="text-muted leading-relaxed">
                    Understanding your net worth gives you a complete picture of your financial position. It's not about the number—it's about knowing where you stand.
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
                                A snapshot calculator that adds up everything you own (assets) and subtracts everything you owe (liabilities) to reveal your true financial position.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">What It's For:</div>
                            <div className="text-muted">
                                Gives you a reality check on your actual wealth, not just your income or portfolio balance. Useful for tracking progress over time.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">How to Use It:</div>
                            <div className="text-muted">
                                List all your assets (cash, investments, property, etc.) with their current values. Then list debts (loans, credit cards, etc.). The tool calculates your net worth and shows you asset breakdowns.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">Helpful Analogy:</div>
                            <div className="text-muted">
                                Imagine your finances as a company's balance sheet. Assets are what the company owns, liabilities are what it owes. Net worth is like the company's equity—the true value if everything was settled today. This tool creates your personal balance sheet.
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
                {/* Assets */}
                <Card className="bg-cosmic-navy-light border-cosmic">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg text-light">Assets (What You Own)</CardTitle>
                        <Button
                            size="sm"
                            onClick={addAsset}
                            className="bg-green-600 hover:bg-green-700 text-white"
                        >
                            <Plus className="h-4 w-4" />
                        </Button>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {assets.map((asset) => (
                            <div key={asset.id} className="flex gap-2 items-start">
                                <div className="flex-1 space-y-2">
                                    <Input
                                        placeholder="Asset name"
                                        value={asset.name}
                                        onChange={(e) => updateAsset(asset.id, 'name', e.target.value)}
                                        className="bg-cosmic-navy-lighter border-cosmic text-light text-sm"
                                    />
                                    <div className="flex gap-2">
                                        <Input
                                            type="number"
                                            placeholder="Value"
                                            value={asset.value}
                                            onChange={(e) => updateAsset(asset.id, 'value', e.target.value)}
                                            className="bg-cosmic-navy-lighter border-cosmic text-light"
                                        />
                                        <select
                                            value={asset.category}
                                            onChange={(e) => updateAsset(asset.id, 'category', e.target.value)}
                                            className="bg-cosmic-navy-lighter border border-cosmic text-light rounded-md px-2 text-sm"
                                        >
                                            {Object.entries(assetCategories).map(([key, cat]) => (
                                                <option key={key} value={key}>{cat.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                {assets.length > 1 && (
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => removeAsset(asset.id)}
                                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                    >
                                        <Minus className="h-4 w-4" />
                                    </Button>
                                )}
                            </div>
                        ))}
                        <div className="pt-3 border-t border-cosmic">
                            <p className="text-light font-medium">Total Assets: ${totalAssets.toLocaleString()}</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Liabilities */}
                <Card className="bg-cosmic-navy-light border-cosmic">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg text-light">Liabilities (What You Owe)</CardTitle>
                        <Button
                            size="sm"
                            onClick={addLiability}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            <Plus className="h-4 w-4" />
                        </Button>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {liabilities.map((liability) => (
                            <div key={liability.id} className="flex gap-2 items-start">
                                <div className="flex-1 space-y-2">
                                    <Input
                                        placeholder="Debt/Liability name"
                                        value={liability.name}
                                        onChange={(e) => updateLiability(liability.id, 'name', e.target.value)}
                                        className="bg-cosmic-navy-lighter border-cosmic text-light text-sm"
                                    />
                                    <Input
                                        type="number"
                                        placeholder="Amount owed"
                                        value={liability.value}
                                        onChange={(e) => updateLiability(liability.id, 'value', e.target.value)}
                                        className="bg-cosmic-navy-lighter border-cosmic text-light"
                                    />
                                </div>
                                {liabilities.length > 1 && (
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => removeLiability(liability.id)}
                                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                    >
                                        <Minus className="h-4 w-4" />
                                    </Button>
                                )}
                            </div>
                        ))}
                        <div className="pt-3 border-t border-cosmic">
                            <p className="text-light font-medium">Total Liabilities: ${totalLiabilities.toLocaleString()}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Net Worth Result */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
            >
                <Card className={`border-2 ${
                    netWorth > 0 ? 'border-green-500/50 bg-green-500/5' :
                    netWorth < 0 ? 'border-red-500/50 bg-red-500/5' :
                    'border-blue-500/50 bg-blue-500/5'
                }`}>
                    <CardContent className="pt-6">
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-3 mb-2">
                                <PiggyBank className={`h-8 w-8 ${
                                    netWorth > 0 ? 'text-green-400' :
                                    netWorth < 0 ? 'text-red-400' :
                                    'text-blue-400'
                                }`} />
                                <div>
                                    <p className="text-sm text-muted">Your Net Worth</p>
                                    <p className={`text-4xl font-light ${
                                        netWorth > 0 ? 'text-green-400' :
                                        netWorth < 0 ? 'text-red-400' :
                                        'text-light'
                                    }`}>
                                        ${netWorth.toLocaleString()}
                                    </p>
                                </div>
                            </div>
                            <p className="text-sm text-muted mt-3">
                                {netWorth > 0 && 'Your assets exceed your liabilities. Focus on growing assets and minimizing unnecessary debt.'}
                                {netWorth < 0 && 'Your liabilities exceed your assets. Focus on reducing debt and building savings before investing.'}
                                {netWorth === 0 && 'Your assets equal your liabilities. A starting point to build from.'}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Asset Breakdown */}
                {totalAssets > 0 && (
                    <Card className="bg-cosmic-navy-light border-cosmic">
                        <CardHeader>
                            <CardTitle className="text-lg text-light">Asset Breakdown</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {Object.entries(assetCategories).map(([key, cat]) => {
                                    const categoryTotal = getCategoryTotal(assets, key);
                                    const percentage = totalAssets > 0 ? ((categoryTotal / totalAssets) * 100).toFixed(1) : 0;
                                    
                                    if (categoryTotal === 0) return null;
                                    
                                    return (
                                        <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-cosmic-navy-lighter">
                                            <div>
                                                <p className="text-light">{cat.label}</p>
                                                <p className="text-xs text-muted">${categoryTotal.toLocaleString()}</p>
                                            </div>
                                            <div className="text-sm font-medium text-golden">
                                                {percentage}%
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                )}

                <Card className="bg-cosmic-navy-lighter border-cosmic">
                    <CardContent className="pt-6 flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-golden flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-xs text-muted italic">
                                Net worth is a snapshot, not a destination. Track it over time to see progress. Focus on the trajectory, not the absolute number. What matters is understanding your position and making informed decisions.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}