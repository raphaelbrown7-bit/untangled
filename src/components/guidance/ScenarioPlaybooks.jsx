import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const PLAYBOOKS = [
    {
        id: 'drop',
        title: 'If Market Drops Sharply',
        happening: 'Price has fallen quickly, creating fear and uncertainty.',
        todo: ['Revisit your profit plan — is this within your expected range?', 'Avoid making decisions from panic', 'Zoom out — short-term drops often look small on longer charts'],
        avoid: ['Selling everything in fear', 'Reacting to headlines', 'Abandoning your plan without reason'],
    },
    {
        id: 'wave3',
        title: 'If Wave 3 Confirms',
        happening: 'Momentum is strengthening and the market may be entering a stronger expansion phase.',
        todo: ['Begin scaling profits gradually', 'Stay disciplined and follow your profit plan', 'Stick to your original stages — do not improvise'],
        avoid: ['Waiting for a perfect top', 'Overconfidence', 'Chasing the move if you missed the early entry'],
    },
    {
        id: 'wave4',
        title: 'If Wave 4 Begins',
        happening: 'The market is slowing down and moving sideways after a strong run. This is normal.',
        todo: ['Continue locking in gains at your plan stages', 'Reduce exposure gradually', 'Stay patient — this phase can last longer than expected'],
        avoid: ['Frustration-driven decisions', 'Adding large new positions expecting another surge', 'Panic selling on temporary pullbacks'],
    },
    {
        id: 'wave5',
        title: 'If Wave 5 / Euphoria Appears',
        happening: 'Public excitement is high and prices are pushing higher. Risk is increasing quietly.',
        todo: ['Protect profits and reduce risk', 'Execute later stages of your profit plan', 'Remind yourself: tops are hard to time exactly'],
        avoid: ['Holding everything for the absolute peak', 'New FOMO-driven positions', 'Dismissing risk because price feels strong'],
    },
    {
        id: 'corrective',
        title: 'If Market Remains Corrective',
        happening: 'No clear direction. Price is consolidating and confirmations remain low.',
        todo: ['Focus on preparation, not action', 'Review and update your profit plan', 'Build knowledge during quiet periods'],
        avoid: ['Forcing trades because you feel impatient', 'Overtrading on sideways movement', 'Letting anxiety drive decisions'],
    },
];

export default function ScenarioPlaybooks() {
    const [openId, setOpenId] = useState(null);

    return (
        <div className="bg-cosmic-navy-light rounded-2xl border border-cosmic overflow-hidden">
            <div className="p-5 border-b border-cosmic">
                <h2 className="text-lg font-medium text-light">Scenario Playbooks</h2>
                <p className="text-xs text-muted mt-1">Simple guidance for common market situations</p>
            </div>
            <div className="divide-y divide-cosmic">
                {PLAYBOOKS.map((pb) => {
                    const isOpen = openId === pb.id;
                    return (
                        <div key={pb.id}>
                            <button
                                onClick={() => setOpenId(isOpen ? null : pb.id)}
                                className="w-full flex items-center justify-between px-5 py-4 hover:bg-cosmic-navy-lighter transition-colors text-left"
                            >
                                <span className="text-sm font-medium text-light">{pb.title}</span>
                                {isOpen ? <ChevronUp className="h-4 w-4 text-muted flex-shrink-0" /> : <ChevronDown className="h-4 w-4 text-muted flex-shrink-0" />}
                            </button>
                            {isOpen && (
                                <div className="px-5 pb-5 space-y-4">
                                    <div className="bg-cosmic-navy rounded-xl p-4">
                                        <div className="text-xs font-medium text-muted uppercase tracking-widest mb-1.5">What Is Happening</div>
                                        <p className="text-sm text-light leading-relaxed">{pb.happening}</p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="bg-cosmic-navy rounded-xl border border-green-500/15 p-4">
                                            <div className="text-xs font-medium text-green-400 mb-2">What To Do</div>
                                            <ul className="space-y-1.5">
                                                {pb.todo.map((item, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-xs text-muted">
                                                        <div className="w-1 h-1 rounded-full bg-green-400/60 flex-shrink-0 mt-1.5" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="bg-cosmic-navy rounded-xl border border-red-500/15 p-4">
                                            <div className="text-xs font-medium text-red-400 mb-2">What To Avoid</div>
                                            <ul className="space-y-1.5">
                                                {pb.avoid.map((item, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-xs text-muted">
                                                        <div className="w-1 h-1 rounded-full bg-red-400/60 flex-shrink-0 mt-1.5" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}