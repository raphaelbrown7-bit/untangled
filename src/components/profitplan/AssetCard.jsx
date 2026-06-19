import { Pencil, Trash2, ChevronRight } from 'lucide-react';

export default function AssetCard({ plan, onOpen, onEdit, onDelete }) {
    return (
        <div className="bg-cosmic-navy rounded-xl border border-cosmic p-4 flex items-center justify-between gap-3 hover:border-golden/20 transition-colors">
            <button className="flex-1 text-left min-w-0" onClick={() => onOpen(plan)}>
                <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-sm font-medium text-light">{plan.asset_name}</span>
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-muted">
                    <span>{plan.amount_held} units</span>
                    <span>·</span>
                    <span>Avg entry: <span className="text-light">${Number(plan.entry_price).toLocaleString()}</span></span>
                    {plan.target_levels?.length > 0 && (
                        <>
                            <span>·</span>
                            <span>{plan.target_levels.length} target{plan.target_levels.length > 1 ? 's' : ''}</span>
                        </>
                    )}
                </div>
            </button>

            <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                    onClick={() => onEdit(plan)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-muted hover:text-golden hover:bg-cosmic-navy-lighter transition-colors"
                    title="Edit"
                >
                    <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                    onClick={() => onDelete(plan.id)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-muted hover:text-red-400 hover:bg-red-950/20 transition-colors"
                    title="Delete"
                >
                    <Trash2 className="h-3.5 w-3.5" />
                </button>
                <button
                    onClick={() => onOpen(plan)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-muted hover:text-golden transition-colors"
                    title="View plan"
                >
                    <ChevronRight className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
}