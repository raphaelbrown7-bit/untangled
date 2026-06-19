import { Compass } from 'lucide-react';

const WAVE_GUIDANCE = {
    1: "Current market phase is Wave 1. Early positioning phase — focus on building, not exits.",
    2: "Current market phase is Wave 2. Focus on preparation, not aggressive exits.",
    3: "Current market phase is Wave 3. This is where you begin your profit ladder gradually.",
    4: "Current market phase is Wave 4. Continue reducing risk and securing gains.",
    5: "Current market phase is Wave 5. Profit protection matters more than holding for perfection.",
};

const WAVE_COLORS = {
    1: 'border-blue-500/30 bg-blue-950/20 text-blue-400',
    2: 'border-red-500/30 bg-red-950/20 text-red-400',
    3: 'border-green-500/30 bg-green-950/20 text-green-400',
    4: 'border-yellow-500/30 bg-yellow-950/20 text-yellow-400',
    5: 'border-orange-500/30 bg-orange-950/20 text-orange-400',
};

export default function WaveGuidanceLabel({ currentWave, isConfirmed }) {
    if (!isConfirmed || !currentWave) {
        return (
            <div className="rounded-xl border border-white/10 bg-white/5 p-4 flex items-start gap-3">
                <Compass className="h-4 w-4 text-muted flex-shrink-0 mt-0.5" />
                <p className="text-xs text-muted leading-relaxed">
                    Current market phase is still developing. Use this plan as preparation.
                </p>
            </div>
        );
    }

    const colors = WAVE_COLORS[currentWave] || '';
    const guidance = WAVE_GUIDANCE[currentWave] || '';

    return (
        <div className={`rounded-xl border p-4 flex items-start gap-3 ${colors}`}>
            <Compass className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed">{guidance}</p>
        </div>
    );
}