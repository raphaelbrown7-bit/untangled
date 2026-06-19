/**
 * MarketActionPanel — phases 2–5
 * Displays: Action Strip, Confidence Meter, What To Do / Ignore, Daily Context
 * Each section is independent. Missing data shows fallback, never breaks.
 */

const WAVE_DATA = {
    1: {
        action: 'Focus on building position. Early stage — no urgency.',
        todo: ['Build awareness of the market structure', 'Stay patient with your entries', 'Observe how the market behaves'],
        ignore: ['Short-term price drops', 'Urgency to act fast', 'Headlines predicting quick gains'],
        daily: 'Market is in an early recovery phase. Most people are still skeptical. This is typically a time for preparation rather than aggressive moves.',
    },
    2: {
        action: 'Focus on preparation. Do not rush exits.',
        todo: ['Review and update your profit plan', 'Stay patient — structure is still developing', 'Use this time to prepare, not react'],
        ignore: ['Panic selling on dips', 'Short-term noise and volatility', 'Sudden hype or fear headlines'],
        daily: 'Market remains in a corrective phase. Momentum has not fully returned yet. Patience still matters more than action.',
    },
    3: {
        action: 'Begin scaling out gradually.',
        todo: ['Start your profit-taking plan — Stage 1 or 2', 'Stay disciplined and follow your plan', 'Avoid letting gains disappear by holding too long'],
        ignore: ['Chasing further price increases', 'Overconfidence in how high it can go', 'Adding large new positions at current levels'],
        daily: 'Market is showing momentum and broader participation. This is where gradual profit-taking becomes relevant. Discipline matters more than greed here.',
    },
    4: {
        action: 'Continue securing gains.',
        todo: ['Lock in gains at Stage 2 or 3 of your profit ladder', 'Reduce risk exposure gradually', 'Stay patient through the sideways chop'],
        ignore: ['Frustration from slow movement', 'Adding large positions expecting another surge', 'Panic from temporary pullbacks'],
        daily: 'Market is consolidating after the strong move. This phase feels slow and frustrating, but it is a normal part of the cycle. Focus on protecting what you have.',
    },
    5: {
        action: 'Protect profits and reduce risk.',
        todo: ['Execute Stage 3 or Runner strategy from your profit plan', 'Reduce overall exposure', 'Avoid holding everything waiting for a perfect top'],
        ignore: ['Holding for the absolute peak', 'New FOMO-driven positions', 'Dismissing risk because price looks strong'],
        daily: 'Market is in a late-stage push. Excitement is high, but this is historically where risk increases. Protecting gains matters more than maximizing them.',
    },
};

const FALLBACK = {
    action: 'Market still developing. Stay patient.',
    todo: ['Monitor the market without pressure', 'Review your profit plan', 'Stay informed without reacting'],
    ignore: ['Urgency to act immediately', 'Headlines creating fear or greed', 'Making decisions without a plan'],
    daily: 'Market structure is still developing. No confirmed direction yet. This is a good time to prepare your plan so you are ready when the market clarifies.',
};

function getConfidenceLabel(trueCount) {
    if (typeof trueCount !== 'number') return null;
    if (trueCount <= 2) return { label: 'Low', level: trueCount, color: 'bg-red-400', textColor: 'text-red-400' };
    if (trueCount <= 4) return { label: 'Building', level: trueCount, color: 'bg-yellow-400', textColor: 'text-yellow-400' };
    return { label: 'Strong', level: trueCount, color: 'bg-green-400', textColor: 'text-green-400' };
}

export default function MarketActionPanel({ currentWave, isConfirmed, trueCount }) {
    const data = (isConfirmed && currentWave && WAVE_DATA[currentWave]) ? WAVE_DATA[currentWave] : FALLBACK;
    const confidence = getConfidenceLabel(trueCount);

    return (
        <div className="space-y-3">
            {/* Phase 2 — Action Strip */}
            <div className="rounded-xl border border-golden/20 bg-golden/5 px-4 py-3 flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-golden flex-shrink-0"></div>
                <p className="text-xs text-golden font-medium">
                    Right now: <span className="font-normal text-golden/90">{data.action}</span>
                </p>
            </div>

            {/* Phase 3 — Confidence Meter */}
            <div className="bg-cosmic-navy rounded-xl border border-cosmic p-4">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-light">Market Confidence</span>
                    {confidence ? (
                        <span className={`text-xs font-medium ${confidence.textColor}`}>{confidence.label}</span>
                    ) : (
                        <span className="text-xs text-muted">Unavailable</span>
                    )}
                </div>
                {confidence ? (
                    <>
                        <div className="w-full h-1.5 bg-cosmic-navy-lighter rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all duration-500 ${confidence.color}`}
                                style={{ width: `${(confidence.level / 6) * 100}%` }}
                            />
                        </div>
                        <div className="flex justify-between text-xs text-muted mt-1">
                            <span>Low</span>
                            <span>{confidence.level} of 6 confirmations</span>
                            <span>Strong</span>
                        </div>
                    </>
                ) : (
                    <p className="text-xs text-muted">Confidence data unavailable</p>
                )}
            </div>

            {/* Phase 4 — What To Do / What To Ignore */}
            <div className="grid grid-cols-2 gap-3">
                <div className="bg-cosmic-navy rounded-xl border border-green-500/15 p-4">
                    <h4 className="text-xs font-medium text-green-400 mb-2">What To Do</h4>
                    <ul className="space-y-1.5">
                        {data.todo.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-muted">
                                <div className="w-1 h-1 rounded-full bg-green-400/60 flex-shrink-0 mt-1.5"></div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="bg-cosmic-navy rounded-xl border border-red-500/15 p-4">
                    <h4 className="text-xs font-medium text-red-400 mb-2">What To Ignore</h4>
                    <ul className="space-y-1.5">
                        {data.ignore.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-muted">
                                <div className="w-1 h-1 rounded-full bg-red-400/60 flex-shrink-0 mt-1.5"></div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Phase 5 — Daily Micro Update */}
            <div className="bg-cosmic-navy rounded-xl border border-cosmic p-4">
                <h4 className="text-xs font-medium text-muted uppercase tracking-widest mb-2">Today's Market Context</h4>
                <p className="text-xs text-light leading-relaxed">{data.daily}</p>
            </div>
        </div>
    );
}