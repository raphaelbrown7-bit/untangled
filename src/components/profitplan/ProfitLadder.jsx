import { motion } from 'framer-motion';
import { TrendingUp, ShieldCheck, Flame, Zap } from 'lucide-react';

const STAGES = [
    {
        number: 1,
        title: 'First Profit',
        percentage: '10–15%',
        icon: TrendingUp,
        color: 'text-green-400',
        borderColor: 'border-green-500/20',
        bgColor: 'bg-green-950/15',
        dotColor: 'bg-green-400',
        why: "Locking in your first profit removes the pressure of \"what if it drops.\" You've already won — everything after this is bonus.",
    },
    {
        number: 2,
        title: 'Momentum Profit',
        percentage: '10–20%',
        icon: Zap,
        color: 'text-blue-400',
        borderColor: 'border-blue-500/20',
        bgColor: 'bg-blue-950/15',
        dotColor: 'bg-blue-400',
        why: 'The asset is showing strength. Taking another portion here gives you a meaningful return while keeping most of your position active.',
    },
    {
        number: 3,
        title: 'Emotional Peak Protection',
        percentage: '20–30%',
        icon: ShieldCheck,
        color: 'text-yellow-400',
        borderColor: 'border-yellow-500/20',
        bgColor: 'bg-yellow-950/15',
        dotColor: 'bg-yellow-400',
        why: 'This is where most people hold too long. Markets peak when excitement is highest. Selling here protects you from the emotional trap.',
    },
    {
        number: 4,
        title: 'Runner',
        percentage: 'Keep remainder',
        icon: Flame,
        color: 'text-orange-400',
        borderColor: 'border-orange-500/20',
        bgColor: 'bg-orange-950/15',
        dotColor: 'bg-orange-400',
        why: "You've secured profits at 3 stages. This leftover piece is your \"free ride\" — it can run further without any emotional weight.",
    },
];

export default function ProfitLadder({ plan }) {
    return (
        <div className="space-y-3">
            {/* Plan header */}
            <div className="bg-cosmic-navy rounded-xl p-4 border border-cosmic">
                <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-light">{plan.asset_name}</h4>
                    <span className="text-xs text-muted">{plan.amount_held} units</span>
                </div>
                <div className="flex gap-4 text-xs text-muted">
                    <span>Entry: <span className="text-light">${plan.entry_price.toLocaleString()}</span></span>
                    {plan.target_levels?.length > 0 && (
                        <span>Targets: <span className="text-golden">{plan.target_levels.map(t => `$${t.toLocaleString()}`).join(', ')}</span></span>
                    )}
                </div>
                {plan.notes && (
                    <p className="text-xs text-muted mt-2 italic">"{plan.notes}"</p>
                )}
            </div>

            {/* Profit ladder stages */}
            {STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                return (
                    <motion.div
                        key={stage.number}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        className={`rounded-xl border ${stage.borderColor} ${stage.bgColor} p-4`}
                    >
                        <div className="flex items-start gap-3">
                            <div className="flex flex-col items-center gap-1 pt-0.5">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${stage.bgColor} border ${stage.borderColor}`}>
                                    <Icon className={`h-4 w-4 ${stage.color}`} />
                                </div>
                                {idx < STAGES.length - 1 && (
                                    <div className="w-px h-4 bg-white/10"></div>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <h5 className={`text-sm font-medium ${stage.color}`}>
                                        Stage {stage.number}: {stage.title}
                                    </h5>
                                    <span className="text-xs text-light font-medium bg-white/5 rounded-full px-2.5 py-0.5">
                                        {stage.percentage}
                                    </span>
                                </div>
                                <p className="text-xs text-muted leading-relaxed">{stage.why}</p>
                            </div>
                        </div>
                    </motion.div>
                );
            })}

            {/* Calm reminder */}
            <div className="text-center py-3">
                <p className="text-xs text-muted italic">
                    "The goal is not to sell perfectly — it's to pay yourself gradually."
                </p>
            </div>
        </div>
    );
}