import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Calculator, Compass, TrendingUp } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { PersonalizationEngine } from '@/components/PersonalizationEngine';
import DecisionClarityTool from '@/components/tools/DecisionClarityTool';
import RiskExposureCalculator from '@/components/tools/RiskExposureCalculator';
import CompoundingCalculator from '@/components/interactive/CompoundingCalculator';
import PortfolioSimulator from '@/components/tools/PortfolioSimulator';
import NetWorthCalculator from '@/components/tools/NetWorthCalculator';
import ScenarioPlanner from '@/components/tools/ScenarioPlanner';

export default function Tools() {
    const location = useLocation();
    const [activeTool, setActiveTool] = useState(location.state?.activeTool || null);

    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try { return await base44.auth.me(); } catch { return null; }
        }
    });

    useEffect(() => {
        if (activeTool && user?.email) {
            PersonalizationEngine.trackInteraction(
                user.email,
                'tool_use',
                activeTool,
                'decision_tool',
                { source: location.state?.source || 'direct' }
            );
        }
    }, [activeTool, user, location.state]);

    const tools = [
        {
            id: 'decision',
            name: 'Decision Clarity Tool',
            description: 'Understand your position before acting',
            icon: Compass,
            component: DecisionClarityTool
        },
        {
            id: 'risk',
            name: 'Risk Exposure Calculator',
            description: 'See how much of your financial life is in volatile assets',
            icon: Calculator,
            component: RiskExposureCalculator
        },
        {
            id: 'portfolio',
            name: 'Portfolio Simulator',
            description: 'Test how different allocations respond to market conditions',
            icon: TrendingUp,
            component: PortfolioSimulator
        },
        {
            id: 'networth',
            name: 'Net Worth Calculator',
            description: 'Get a complete picture of your financial position',
            icon: Calculator,
            component: NetWorthCalculator
        },
        {
            id: 'scenario',
            name: 'Scenario Planner',
            description: 'Map out financial goals and see what\'s realistic',
            icon: Compass,
            component: ScenarioPlanner
        },
        {
            id: 'compounding',
            name: 'Compounding Calculator',
            description: 'Visualize how time affects growth',
            icon: TrendingUp,
            component: CompoundingCalculator
        }
    ];

    const ActiveToolComponent = activeTool ? tools.find(t => t.id === activeTool)?.component : null;

    return (
        <div className="min-h-screen bg-cosmic-navy px-6 py-12">
            <div className="max-w-6xl mx-auto">
                {!activeTool ? (
                    <>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-12"
                        >
                            <h1 className="text-4xl font-light text-light mb-3">Decision Support Tools</h1>
                            <p className="text-muted max-w-2xl">
                                These tools don't tell you what to do. They help you understand your position, see tradeoffs, and recognize where you are before making decisions.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {tools.map((tool, idx) => (
                                <motion.div
                                    key={tool.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    onClick={() => setActiveTool(tool.id)}
                                    className="bg-cosmic-navy-light rounded-2xl p-6 border border-cosmic hover:border-golden/50 transition-all cursor-pointer group"
                                >
                                    <div className="p-3 rounded-xl bg-cosmic-navy-lighter w-fit mb-4 group-hover:bg-golden/10 transition-colors">
                                        <tool.icon className="h-6 w-6 text-golden" />
                                    </div>
                                    <h3 className="text-xl font-medium text-light mb-2 group-hover:text-golden transition-colors">
                                        {tool.name}
                                    </h3>
                                    <p className="text-sm text-muted leading-relaxed mb-4">
                                        {tool.description}
                                    </p>
                                    <Button
                                        variant="outline"
                                        className="w-full border-golden text-golden hover:bg-golden hover:text-cosmic-navy"
                                    >
                                        Open Tool
                                    </Button>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="mt-12 bg-cosmic-navy-light rounded-2xl p-6 border border-cosmic text-center"
                        >
                            <p className="text-muted text-sm italic">
                                These tools emphasize understanding over outcomes. No predictions. No guarantees. Just clarity to help you make decisions that fit your situation.
                            </p>
                        </motion.div>
                    </>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <div className="mb-8">
                            <Button
                                variant="ghost"
                                onClick={() => setActiveTool(null)}
                                className="text-golden hover:text-golden-dark mb-4"
                            >
                                ← Back to Tools
                            </Button>
                        </div>
                        <ActiveToolComponent />
                    </motion.div>
                )}
            </div>
        </div>
    );
}