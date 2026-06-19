const WAVE_STATUS = {
    1: { label: 'Watching',  color: 'text-blue-400',   bg: 'bg-blue-950/30 border-blue-500/20',   action: 'Monitor structure. No urgent action needed.' },
    2: { label: 'Prepare',   color: 'text-yellow-400', bg: 'bg-yellow-950/30 border-yellow-500/20', action: 'Review plan. Do not rush exits.' },
    3: { label: 'Scaling',   color: 'text-green-400',  bg: 'bg-green-950/30 border-green-500/20',  action: 'Begin gradual profit-taking per your plan.' },
    4: { label: 'Secure',    color: 'text-orange-400', bg: 'bg-orange-950/30 border-orange-500/20', action: 'Continue locking in gains. Stay patient.' },
    5: { label: 'Caution',   color: 'text-red-400',    bg: 'bg-red-950/30 border-red-500/20',      action: 'Protect profits and reduce exposure.' },
};

export default function PortfolioReview({ plans = [], currentWave }) {
    const status = WAVE_STATUS[currentWave] || {
        label: 'Watching', color: 'text-muted',
        bg: 'bg-cosmic-navy border-cosmic',
        action: 'Market phase developing. No action needed yet.',
    };

    if (!plans.length) {
        return (
            <div className="bg-cosmic-navy-light rounded-2xl border border-cosmic overflow-hidden">
                <div className="p-5 border-b border-cosmic">
                    <h2 className="text-lg font-medium text-light">Portfolio Review</h2>
                    <p className="text-xs text-muted mt-1">A structured checkup of all your tracked assets</p>
                </div>
                <div className="p-5 text-center py-10">
                    <p className="text-sm text-muted">No assets tracked yet.</p>
                    <p className="text-xs text-muted mt-1">Add assets in My Profit Plan to see your portfolio review here.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-cosmic-navy-light rounded-2xl border border-cosmic overflow-hidden">
            <div className="p-5 border-b border-cosmic">
                <h2 className="text-lg font-medium text-light">Portfolio Review</h2>
                <p className="text-xs text-muted mt-1">Current market context applied to all your assets</p>
            </div>
            <div className="p-5 space-y-3">
                {/* Market-level action banner */}
                <div className={`rounded-xl border px-4 py-3 flex items-center gap-3 ${status.bg}`}>
                    <div className={`text-xs font-semibold px-2 py-0.5 rounded-md border ${status.color} ${status.bg}`}>
                        {status.label}
                    </div>
                    <p className={`text-xs ${status.color}`}>{status.action}</p>
                </div>

                {/* Asset rows */}
                <div className="space-y-2">
                    {plans.map((plan) => (
                        <div key={plan.id} className="bg-cosmic-navy rounded-xl px-4 py-3 flex items-center justify-between gap-4">
                            <div>
                                <div className="text-sm font-medium text-light">{plan.asset_name}</div>
                                <div className="text-xs text-muted mt-0.5">
                                    {plan.amount_held} units · Entry {plan.entry_price ? `$${Number(plan.entry_price).toLocaleString()}` : '—'}
                                </div>
                            </div>
                            <div className={`text-xs font-medium px-2 py-1 rounded-lg border ${status.bg} ${status.color} flex-shrink-0`}>
                                {status.label}
                            </div>
                        </div>
                    ))}
                </div>

                <p className="text-xs text-muted text-center pt-1">
                    Status driven by current wave. Update assets in My Profit Plan.
                </p>
            </div>
        </div>
    );
}