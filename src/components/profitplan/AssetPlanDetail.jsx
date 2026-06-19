import { ArrowLeft } from 'lucide-react';
import WaveGuidanceLabel from './WaveGuidanceLabel';
import ProfitLadder from './ProfitLadder';

export default function AssetPlanDetail({ plan, currentWave, isConfirmed, onBack }) {
    return (
        <div className="space-y-4">
            {/* Back nav */}
            <button
                onClick={onBack}
                className="flex items-center gap-2 text-sm text-muted hover:text-light transition-colors"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to portfolio
            </button>

            {/* Asset header */}
            <div className="bg-cosmic-navy rounded-xl border border-cosmic p-4">
                <div className="flex items-baseline justify-between flex-wrap gap-2">
                    <h3 className="text-base font-medium text-light">{plan.asset_name}</h3>
                    <span className="text-xs text-muted">Profit Plan</span>
                </div>
                <div className="flex flex-wrap gap-4 mt-2 text-xs text-muted">
                    <span>Amount held: <span className="text-light">{plan.amount_held}</span></span>
                    <span>Avg entry: <span className="text-light">${Number(plan.entry_price).toLocaleString()}</span></span>
                    {plan.target_levels?.length > 0 && (
                        <span>Targets: <span className="text-golden">{plan.target_levels.map(t => `$${Number(t).toLocaleString()}`).join(', ')}</span></span>
                    )}
                </div>
                {plan.notes && (
                    <p className="text-xs text-muted mt-2 italic">"{plan.notes}"</p>
                )}
            </div>

            {/* Wave guidance */}
            <WaveGuidanceLabel currentWave={currentWave} isConfirmed={isConfirmed} />

            {/* Profit ladder */}
            <ProfitLadder plan={plan} />
        </div>
    );
}