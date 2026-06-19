import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';
const card = { background: '#111020', border: '1px solid rgba(139,92,246,0.15)', borderRadius: '1rem', padding: '20px' };
const fmt = (n, dec = 2) => n == null ? '—' : Number(n).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });

const emptyForm = { asset_name: '', amount_held: '', entry_price: '', target_levels: '', notes: '' };

function PlanModal({ plan, onClose, onSave }) {
  const [form, setForm] = useState(plan ? {
    asset_name: plan.asset_name || '',
    amount_held: plan.amount_held || '',
    entry_price: plan.entry_price || '',
    target_levels: (plan.target_levels || []).join(', '),
    notes: plan.notes || '',
  } : emptyForm);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    onSave({
      asset_name: form.asset_name,
      amount_held: parseFloat(form.amount_held) || 0,
      entry_price: parseFloat(form.entry_price) || 0,
      target_levels: form.target_levels.split(',').map(s => parseFloat(s.trim())).filter(Boolean),
      notes: form.notes,
    });
  };

  const fields = [
    { key: 'asset_name', label: 'Asset Name', type: 'text', placeholder: 'e.g. Bitcoin' },
    { key: 'amount_held', label: 'Amount Held', type: 'number', placeholder: '0.00' },
    { key: 'entry_price', label: 'Entry Price (USD)', type: 'number', placeholder: '0.00' },
    { key: 'target_levels', label: 'Target Prices (comma-separated)', type: 'text', placeholder: '50000, 80000, 120000' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}>
      <motion.div initial={{ scale: 0.95, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 16 }}
        onClick={e => e.stopPropagation()}
        style={{ width: '100%', maxWidth: 420, background: '#111020', border: '1px solid rgba(139,92,246,0.25)', borderRadius: '1.25rem', padding: 24, fontFamily: ff }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <span style={{ fontWeight: 700, fontSize: 15 }}>{plan ? 'Edit Plan' : 'Add Plan'}</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }}><X size={16} /></button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {fields.map(f => (
            <div key={f.key}>
              <Label>{f.label}</Label>
              <input type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={e => set(f.key, e.target.value)} style={inputStyle} />
            </div>
          ))}
          <div>
            <Label>Notes (optional)</Label>
            <textarea placeholder="Add notes..." value={form.notes} onChange={e => set('notes', e.target.value)}
              rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
          </div>
        </div>
        <button onClick={handleSave} disabled={!form.asset_name || !form.entry_price}
          style={{ marginTop: 20, width: '100%', padding: '10px', borderRadius: 10, background: 'linear-gradient(135deg, #7c3aed, #5b21b6)', border: 'none', color: 'white', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: ff }}>
          {plan ? 'Save Changes' : 'Create Plan'}
        </button>
      </motion.div>
    </motion.div>
  );
}

function PlanCard({ plan, onEdit, onDelete }) {
  const [currentPrice, setCurrentPrice] = useState(plan.current_price || plan.entry_price || 0);
  const targets = plan.target_levels || [];
  const entry = plan.entry_price || 0;
  const highest = targets.length ? Math.max(...targets) : entry * 2;
  const pct = highest > entry ? Math.min(((currentPrice - entry) / (highest - entry)) * 100, 100) : 0;

  return (
    <motion.div layout style={card}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: 16 }}>{plan.asset_name}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>
            {fmt(plan.amount_held, 4)} held · Entry: ${fmt(plan.entry_price)}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={() => onEdit(plan)} style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)', color: '#a78bfa', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Pencil size={12} />
          </button>
          <button onClick={() => onDelete(plan.id)} style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.18)', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Trash2 size={12} />
          </button>
        </div>
      </div>

      {/* Target badges */}
      {targets.length > 0 && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
          {targets.map((t, i) => {
            const mult = entry > 0 ? (t / entry).toFixed(1) : '?';
            return (
              <span key={i} style={{ padding: '3px 10px', borderRadius: 999, fontSize: 10, fontWeight: 700, background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.25)', color: '#a78bfa' }}>
                ${Number(t).toLocaleString()} · {mult}x
              </span>
            );
          })}
        </div>
      )}

      {/* Progress bar */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
          <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.08em', color: 'rgba(139,92,246,0.6)', textTransform: 'uppercase' }}>Progress to target</span>
          <span style={{ fontSize: 10, color: '#a78bfa', fontWeight: 700 }}>{Math.max(0, pct).toFixed(0)}%</span>
        </div>
        <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ width: `${Math.max(0, pct)}%`, height: '100%', background: 'linear-gradient(90deg, #7c3aed, #a78bfa)', borderRadius: 999, transition: 'width 0.4s ease' }} />
        </div>
      </div>

      {/* Current price input */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', whiteSpace: 'nowrap' }}>Current price:</span>
        <input type="number" value={currentPrice} onChange={e => setCurrentPrice(parseFloat(e.target.value) || 0)}
          style={{ ...inputStyle, flex: 1, padding: '4px 8px', fontSize: 12 }} />
      </div>

      {plan.notes && (
        <div style={{ marginTop: 10, fontSize: 11, color: 'rgba(255,255,255,0.35)', lineHeight: 1.6, borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 10 }}>
          {plan.notes}
        </div>
      )}
    </motion.div>
  );
}

export default function MyPlansTab() {
  const qc = useQueryClient();
  const [showModal, setShowModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const { data: user } = useQuery({ queryKey: ['user'], queryFn: () => base44.auth.me() });

  const { data: plans = [] } = useQuery({
    queryKey: ['profitPlans'],
    queryFn: () => base44.entities.ProfitPlan.list('-created_date'),
  });

  const createPlan = useMutation({
    mutationFn: data => base44.entities.ProfitPlan.create({ ...data, user_email: user?.email || '' }),
    onSuccess: () => { qc.invalidateQueries(['profitPlans']); setShowModal(false); },
  });

  const updatePlan = useMutation({
    mutationFn: ({ id, data }) => base44.entities.ProfitPlan.update(id, data),
    onSuccess: () => { qc.invalidateQueries(['profitPlans']); setEditingPlan(null); },
  });

  const deletePlan = useMutation({
    mutationFn: id => base44.entities.ProfitPlan.delete(id),
    onSuccess: () => qc.invalidateQueries(['profitPlans']),
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>My Plans ({plans.length})</span>
        <button onClick={() => setShowModal(true)} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 14px', borderRadius: 999, background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.35)', color: '#a78bfa', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: ff }}>
          <Plus size={13} /> Add Plan
        </button>
      </div>

      {plans.length === 0 ? (
        <div style={{ ...card, textAlign: 'center', padding: 40, color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
          No plans yet. Create your first profit plan above.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {plans.map(plan => (
            <PlanCard key={plan.id} plan={plan} onEdit={p => setEditingPlan(p)} onDelete={id => deletePlan.mutate(id)} />
          ))}
        </div>
      )}

      <AnimatePresence>
        {showModal && <PlanModal onClose={() => setShowModal(false)} onSave={data => createPlan.mutate(data)} />}
        {editingPlan && <PlanModal plan={editingPlan} onClose={() => setEditingPlan(null)} onSave={data => updatePlan.mutate({ id: editingPlan.id, data })} />}
      </AnimatePresence>
    </div>
  );
}

const inputStyle = { width: '100%', padding: '8px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.18)', borderRadius: 8, color: 'white', fontSize: 13, fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif', outline: 'none', boxSizing: 'border-box' };
function Label({ children }) {
  return <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(139,92,246,0.65)', textTransform: 'uppercase', marginBottom: 4 }}>{children}</div>;
}