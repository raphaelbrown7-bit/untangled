import { useState } from 'react';

const ITEMS = [
    { id: 'wave',   label: 'Is the wave confirmed?' },
    { id: 'plan',   label: 'Have you reviewed your profit plan?' },
    { id: 'fear',   label: 'Are you reacting to structure, not fear?' },
    { id: 'first',  label: 'Have you already taken first profits?' },
    { id: 'chase',  label: 'Are you avoiding chasing a late move?' },
];

export default function DecisionChecklist() {
    const [checked, setChecked] = useState({});

    const toggle = (id) => setChecked(prev => ({ ...prev, [id]: !prev[id] }));
    const allChecked = ITEMS.every(i => checked[i.id]);

    return (
        <div className="bg-cosmic-navy-light rounded-2xl border border-cosmic overflow-hidden">
            <div className="p-5 border-b border-cosmic">
                <h2 className="text-lg font-medium text-light">Decision Checklist</h2>
                <p className="text-xs text-muted mt-1">Run through this before taking any action</p>
            </div>
            <div className="p-5 space-y-3">
                {ITEMS.map((item) => {
                    const isChecked = !!checked[item.id];
                    return (
                        <button
                            key={item.id}
                            onClick={() => toggle(item.id)}
                            className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 border transition-colors text-left ${
                                isChecked
                                    ? 'bg-green-950/30 border-green-500/25'
                                    : 'bg-cosmic-navy border-cosmic hover:border-golden/30'
                            }`}
                        >
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors ${
                                isChecked ? 'border-green-400 bg-green-400' : 'border-muted'
                            }`}>
                                {isChecked && <div className="w-2 h-2 rounded-full bg-cosmic-navy" />}
                            </div>
                            <span className={`text-sm ${isChecked ? 'text-green-400' : 'text-light'}`}>{item.label}</span>
                        </button>
                    );
                })}

                <div className={`rounded-xl px-4 py-3 border transition-colors ${
                    allChecked ? 'border-golden/30 bg-golden/5' : 'border-cosmic bg-cosmic-navy'
                }`}>
                    <p className="text-xs text-center text-muted leading-relaxed">
                        {allChecked
                            ? '✓ You are approaching this with structure. Proceed with confidence.'
                            : 'Decisions work better when made from structure, not emotion.'}
                    </p>
                </div>
            </div>
        </div>
    );
}