const WAVE_NAMES = { 1: 'Wave 1', 2: 'Wave 2', 3: 'Wave 3', 4: 'Wave 4', 5: 'Wave 5' };

const WAVE_FOCUS = {
    1: 'Preparation and early positioning.',
    2: 'Patience. Do not rush exits or new entries.',
    3: 'Gradual profit-taking and discipline.',
    4: 'Protecting gains and reducing exposure.',
    5: 'Protecting profits and managing risk.',
};

function getConfidenceLabel(trueCount) {
    if (typeof trueCount !== 'number') return 'Unavailable';
    if (trueCount <= 2) return 'Low';
    if (trueCount <= 4) return 'Building';
    return 'Strong';
}

export default function WeeklyReview({ currentWave, trueCount, structuralStatus }) {
    const waveName = WAVE_NAMES[currentWave] || 'Developing';
    const confidence = getConfidenceLabel(trueCount);
    const focus = WAVE_FOCUS[currentWave] || 'Stay patient and observe.';

    const summary = currentWave
        ? `This week the market remained in ${waveName}. Confirmations stand at ${trueCount ?? '—'} of 6, keeping confidence ${confidence.toLowerCase()}. The overall phase did not shift. Focus remains on ${focus.toLowerCase()}`
        : 'This week market structure is still developing. No confirmed wave phase. Focus remains on preparation and patience.';

    return (
        <div className="bg-cosmic-navy-light rounded-2xl border border-cosmic overflow-hidden">
            <div className="p-5 border-b border-cosmic">
                <h2 className="text-lg font-medium text-light">Weekly Review</h2>
                <p className="text-xs text-muted mt-1">A simple reset to understand what changed and what matters next</p>
            </div>
            <div className="p-5 space-y-4">
                {/* Summary */}
                <div className="bg-cosmic-navy rounded-xl p-4">
                    <p className="text-sm text-light leading-relaxed">{summary}</p>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="bg-cosmic-navy rounded-xl p-3 text-center">
                        <div className="text-xs text-muted mb-1">Current Wave</div>
                        <div className="text-sm font-medium text-golden">{waveName}</div>
                    </div>
                    <div className="bg-cosmic-navy rounded-xl p-3 text-center">
                        <div className="text-xs text-muted mb-1">Confidence</div>
                        <div className="text-sm font-medium text-light">{confidence}</div>
                    </div>
                    <div className="bg-cosmic-navy rounded-xl p-3 text-center">
                        <div className="text-xs text-muted mb-1">Structure</div>
                        <div className="text-sm font-medium text-light">{structuralStatus || 'Developing'}</div>
                    </div>
                </div>

                {/* What changed / stayed same */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-cosmic-navy rounded-xl p-4">
                        <div className="text-xs font-medium text-golden mb-2">What Changed</div>
                        <p className="text-xs text-muted leading-relaxed">
                            {trueCount > 2
                                ? 'Confirmations have been building. Market structure is showing signs of progress.'
                                : 'No significant structural shift this week. Market remains in a corrective posture.'}
                        </p>
                    </div>
                    <div className="bg-cosmic-navy rounded-xl p-4">
                        <div className="text-xs font-medium text-light mb-2">What Stayed The Same</div>
                        <p className="text-xs text-muted leading-relaxed">
                            Overall wave phase remains unchanged. Core strategy and profit plan logic stay the same.
                        </p>
                    </div>
                </div>

                {/* Focus next */}
                <div className="rounded-xl border border-golden/20 bg-golden/5 px-4 py-3">
                    <div className="text-xs font-medium text-golden mb-1">What Matters Next</div>
                    <p className="text-xs text-golden/80 leading-relaxed">{focus}</p>
                </div>
            </div>
        </div>
    );
}