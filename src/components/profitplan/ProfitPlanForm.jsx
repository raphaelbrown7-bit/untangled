import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Plus, X } from 'lucide-react';

export default function ProfitPlanForm({ onSave, saving, initialData }) {
    const [form, setForm] = useState({
        asset_name: initialData?.asset_name || '',
        amount_held: initialData?.amount_held ?? '',
        entry_price: initialData?.entry_price ?? '',
        target_levels: initialData?.target_levels || [],
        notes: initialData?.notes || ''
    });
    const [targetInput, setTargetInput] = useState('');

    const addTarget = () => {
        const val = parseFloat(targetInput);
        if (!isNaN(val) && val > 0) {
            setForm(prev => ({ ...prev, target_levels: [...prev.target_levels, val] }));
            setTargetInput('');
        }
    };

    const removeTarget = (idx) => {
        setForm(prev => ({ ...prev, target_levels: prev.target_levels.filter((_, i) => i !== idx) }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.asset_name || !form.amount_held || !form.entry_price) return;
        onSave({
            ...form,
            amount_held: parseFloat(form.amount_held),
            entry_price: parseFloat(form.entry_price),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label className="text-xs text-muted">Asset Name</Label>
                    <Input
                        placeholder="e.g. Bitcoin, Ethereum"
                        value={form.asset_name}
                        onChange={(e) => setForm(prev => ({ ...prev, asset_name: e.target.value }))}
                        className="bg-cosmic-navy border-cosmic text-light placeholder:text-muted/50"
                    />
                </div>
                <div className="space-y-2">
                    <Label className="text-xs text-muted">Amount Held</Label>
                    <Input
                        type="number"
                        step="any"
                        placeholder="e.g. 0.5"
                        value={form.amount_held}
                        onChange={(e) => setForm(prev => ({ ...prev, amount_held: e.target.value }))}
                        className="bg-cosmic-navy border-cosmic text-light placeholder:text-muted/50"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <Label className="text-xs text-muted">Average Entry Price ($)</Label>
                <Input
                    type="number"
                    step="any"
                    placeholder="e.g. 28000"
                    value={form.entry_price}
                    onChange={(e) => setForm(prev => ({ ...prev, entry_price: e.target.value }))}
                    className="bg-cosmic-navy border-cosmic text-light placeholder:text-muted/50"
                />
            </div>

            {/* Target levels */}
            <div className="space-y-2">
                <Label className="text-xs text-muted">Target Price Levels (optional)</Label>
                <div className="flex gap-2">
                    <Input
                        type="number"
                        step="any"
                        placeholder="Add a target price"
                        value={targetInput}
                        onChange={(e) => setTargetInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTarget())}
                        className="bg-cosmic-navy border-cosmic text-light placeholder:text-muted/50 flex-1"
                    />
                    <Button type="button" onClick={addTarget} variant="outline" size="icon" className="border-cosmic text-muted hover:text-golden hover:border-golden">
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
                {form.target_levels.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                        {form.target_levels.map((t, i) => (
                            <span key={i} className="inline-flex items-center gap-1.5 text-xs bg-cosmic-navy rounded-full px-3 py-1.5 text-golden border border-golden/20">
                                ${t.toLocaleString()}
                                <button type="button" onClick={() => removeTarget(i)} className="text-muted hover:text-light">
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                        ))}
                    </div>
                )}
            </div>

            {/* Notes */}
            <div className="space-y-2">
                <Label className="text-xs text-muted">Notes (optional)</Label>
                <Textarea
                    placeholder="Any personal reminders or context..."
                    value={form.notes}
                    onChange={(e) => setForm(prev => ({ ...prev, notes: e.target.value }))}
                    className="bg-cosmic-navy border-cosmic text-light placeholder:text-muted/50 min-h-[80px]"
                />
            </div>

            <Button
                type="submit"
                disabled={saving || !form.asset_name || !form.amount_held || !form.entry_price}
                className="w-full bg-golden hover:bg-golden-dark text-cosmic-navy font-medium"
            >
                {saving ? 'Saving...' : initialData ? 'Save Changes' : 'Generate My Profit Ladder'}
            </Button>
        </form>
    );
}