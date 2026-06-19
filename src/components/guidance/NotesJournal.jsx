import { useState, useRef, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PROMPTS = [
    'Why did I enter this position?',
    'What is my plan if the market runs?',
    'What is my plan if the market corrects?',
    'What mistake do I want to avoid?',
];

function NoteForm({ initial = {}, onSave, onCancel }) {
    const [form, setForm] = useState({
        asset_name: initial.asset_name || '',
        entry_reason: initial.entry_reason || '',
        profit_plan_notes: initial.profit_plan_notes || '',
        remember: initial.remember || '',
        emotional_note: initial.emotional_note || '',
    });
    const firstInputRef = useRef(null);

    useEffect(() => {
        setTimeout(() => firstInputRef.current?.focus(), 50);
    }, []);

    const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

    const anyFilled = Object.values(form).some(v => v.trim());

    return (
        <div className="bg-cosmic-navy rounded-xl border border-golden/20 p-4 space-y-3">
            <input
                ref={firstInputRef}
                placeholder="Asset name (optional)"
                value={form.asset_name}
                onChange={e => set('asset_name', e.target.value)}
                className="w-full bg-cosmic-navy-lighter border border-cosmic rounded-lg px-3 py-2 text-sm text-light placeholder:text-muted outline-none focus:border-golden/50 transition-colors"
            />
            <textarea
                placeholder={PROMPTS[0]}
                value={form.entry_reason}
                onChange={e => set('entry_reason', e.target.value)}
                rows={2}
                className="w-full bg-cosmic-navy-lighter border border-cosmic rounded-lg px-3 py-2 text-sm text-light placeholder:text-muted outline-none focus:border-golden/50 transition-colors resize-none"
            />
            <textarea
                placeholder="Profit plan notes"
                value={form.profit_plan_notes}
                onChange={e => set('profit_plan_notes', e.target.value)}
                rows={2}
                className="w-full bg-cosmic-navy-lighter border border-cosmic rounded-lg px-3 py-2 text-sm text-light placeholder:text-muted outline-none focus:border-golden/50 transition-colors resize-none"
            />
            <textarea
                placeholder={PROMPTS[3]}
                value={form.remember}
                onChange={e => set('remember', e.target.value)}
                rows={2}
                className="w-full bg-cosmic-navy-lighter border border-cosmic rounded-lg px-3 py-2 text-sm text-light placeholder:text-muted outline-none focus:border-golden/50 transition-colors resize-none"
            />
            <textarea
                placeholder="How am I feeling about this? (emotional note)"
                value={form.emotional_note}
                onChange={e => set('emotional_note', e.target.value)}
                rows={2}
                className="w-full bg-cosmic-navy-lighter border border-cosmic rounded-lg px-3 py-2 text-sm text-light placeholder:text-muted outline-none focus:border-golden/50 transition-colors resize-none"
            />
            <div className="flex gap-2 justify-end">
                <Button size="sm" variant="ghost" onClick={onCancel} className="text-muted hover:text-light">
                    <X className="h-3.5 w-3.5 mr-1" /> Cancel
                </Button>
                <Button
                    size="sm"
                    disabled={!anyFilled}
                    onClick={() => onSave(form)}
                    className="bg-golden hover:bg-golden-dark text-cosmic-navy"
                >
                    <Check className="h-3.5 w-3.5 mr-1" /> Save Note
                </Button>
            </div>
        </div>
    );
}

function NoteCard({ note, onEdit, onDelete }) {
    const fields = [
        { label: 'Asset', val: note.asset_name },
        { label: 'Entry reason', val: note.entry_reason },
        { label: 'Profit plan', val: note.profit_plan_notes },
        { label: 'Remember', val: note.remember },
        { label: 'Emotional note', val: note.emotional_note },
    ].filter(f => f.val);

    return (
        <div className="bg-cosmic-navy rounded-xl border border-cosmic p-4">
            <div className="flex items-start justify-between gap-2 mb-3">
                <div className="text-sm font-medium text-golden">{note.asset_name || 'General Note'}</div>
                <div className="flex gap-1 flex-shrink-0">
                    <button onClick={() => onEdit(note)} className="text-muted hover:text-light transition-colors p-1">
                        <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button onClick={() => onDelete(note.id)} className="text-muted hover:text-red-400 transition-colors p-1">
                        <Trash2 className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>
            <div className="space-y-2">
                {fields.map((f, i) => (
                    <div key={i}>
                        <div className="text-xs text-muted mb-0.5">{f.label}</div>
                        <p className="text-xs text-light leading-relaxed">{f.val}</p>
                    </div>
                ))}
            </div>
            <div className="text-xs text-muted mt-3 pt-2 border-t border-cosmic">
                {new Date(note.created_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
        </div>
    );
}

export default function NotesJournal({ userEmail }) {
    const queryClient = useQueryClient();
    const [showForm, setShowForm] = useState(false);
    const [editingNote, setEditingNote] = useState(null);

    const { data: notes = [] } = useQuery({
        queryKey: ['journalNotes', userEmail],
        queryFn: () => base44.entities.JournalNote.filter({ user_email: userEmail }, '-created_date'),
        enabled: !!userEmail,
    });

    const createMutation = useMutation({
        mutationFn: (data) => base44.entities.JournalNote.create({ ...data, user_email: userEmail }),
        onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['journalNotes'] }); setShowForm(false); },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }) => base44.entities.JournalNote.update(id, data),
        onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['journalNotes'] }); setEditingNote(null); },
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => base44.entities.JournalNote.delete(id),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['journalNotes'] }),
    });

    return (
        <div className="bg-cosmic-navy-light rounded-2xl border border-cosmic overflow-hidden">
            <div className="p-5 border-b border-cosmic flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-medium text-light">Notes & Journal</h2>
                    <p className="text-xs text-muted mt-1">Record your thinking, plan, and emotional state</p>
                </div>
                {!showForm && !editingNote && (
                    <Button size="sm" onClick={() => setShowForm(true)} className="bg-golden hover:bg-golden-dark text-cosmic-navy text-xs">
                        <Plus className="h-3.5 w-3.5 mr-1" /> Add Note
                    </Button>
                )}
            </div>

            <div className="p-5 space-y-3">
                {showForm && (
                    <NoteForm onSave={(data) => createMutation.mutate(data)} onCancel={() => setShowForm(false)} />
                )}

                {notes.length === 0 && !showForm && (
                    <div className="text-center py-8">
                        <p className="text-sm text-muted">No notes yet.</p>
                        <p className="text-xs text-muted mt-1">Use notes to record your plan, thinking, and emotional state.</p>
                    </div>
                )}

                {notes.map((note) => (
                    editingNote?.id === note.id ? (
                        <NoteForm
                            key={note.id}
                            initial={editingNote}
                            onSave={(data) => updateMutation.mutate({ id: note.id, data })}
                            onCancel={() => setEditingNote(null)}
                        />
                    ) : (
                        <NoteCard
                            key={note.id}
                            note={note}
                            onEdit={setEditingNote}
                            onDelete={(id) => deleteMutation.mutate(id)}
                        />
                    )
                ))}
            </div>
        </div>
    );
}