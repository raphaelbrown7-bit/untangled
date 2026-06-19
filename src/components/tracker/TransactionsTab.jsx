import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Wallet, Pencil, X, Check } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';
const card = { background: '#111020', border: '1px solid rgba(139,92,246,0.15)', borderRadius: '1rem', padding: '20px' };

const TYPE_COLORS = { buy: '#22c55e', sell: '#ef4444', transfer_in: '#a78bfa', transfer_out: '#a78bfa' };
const TYPE_LABELS = { buy: 'BUY', sell: 'SELL', transfer_in: 'IN', transfer_out: 'OUT' };
const TYPES = ['buy', 'sell', 'transfer_in', 'transfer_out'];

const inputStyle = { width: '100%', padding: '8px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.18)', borderRadius: 8, color: 'white', fontSize: 13, fontFamily: ff, outline: 'none', boxSizing: 'border-box' };

function Label({ children }) {
  return <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(139,92,246,0.65)', textTransform: 'uppercase', marginBottom: 4 }}>{children}</div>;
}

function EditModal({ txn, onClose, onSave, isSaving }) {
  const [form, setForm] = useState({
    asset: txn.asset || '',
    type: txn.type || 'buy',
    quantity: txn.quantity ?? '',
    price_per_unit: txn.price_per_unit ?? '',
    date: txn.date || new Date().toISOString().slice(0, 10),
    notes: txn.notes || '',
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    const qty = parseFloat(form.quantity) || 0;
    const price = parseFloat(form.price_per_unit) || 0;
    onSave({
      asset: form.asset.toUpperCase().trim(),
      type: form.type,
      quantity: qty,
      price_per_unit: price,
      total_value: qty * price,
      date: form.date,
      notes: form.notes || '',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, fontFamily: ff }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        onClick={e => e.stopPropagation()}
        style={{ width: '100%', maxWidth: 480, background: '#0d0b1e', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '1.25rem', boxShadow: '0 0 60px rgba(139,92,246,0.2)', overflow: 'hidden' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid rgba(139,92,246,0.12)' }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(139,92,246,0.7)', textTransform: 'uppercase' }}>Edit Transaction</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', display: 'flex', padding: 4 }}>
            <X size={15} />
          </button>
        </div>

        {/* Form */}
        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 120 }}>
              <Label>Asset</Label>
              <input value={form.asset} onChange={e => set('asset', e.target.value)} style={inputStyle} />
            </div>
            <div style={{ flex: 1, minWidth: 140 }}>
              <Label>Date</Label>
              <input type="date" value={form.date} onChange={e => set('date', e.target.value)} style={{ ...inputStyle, colorScheme: 'dark' }} />
            </div>
          </div>

          <div>
            <Label>Type</Label>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {TYPES.map(t => (
                <button key={t} onClick={() => set('type', t)} style={{
                  padding: '5px 12px', borderRadius: 999, fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: ff,
                  background: form.type === t ? `${TYPE_COLORS[t]}22` : 'rgba(255,255,255,0.04)',
                  border: form.type === t ? `1px solid ${TYPE_COLORS[t]}60` : '1px solid rgba(255,255,255,0.08)',
                  color: form.type === t ? TYPE_COLORS[t] : 'rgba(255,255,255,0.4)',
                }}>{TYPE_LABELS[t]}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 120 }}>
              <Label>Quantity</Label>
              <input type="number" value={form.quantity} onChange={e => set('quantity', e.target.value)} style={inputStyle} />
            </div>
            <div style={{ flex: 1, minWidth: 140 }}>
              <Label>Price per Unit (USD)</Label>
              <input type="number" value={form.price_per_unit} onChange={e => set('price_per_unit', e.target.value)} style={inputStyle} />
            </div>
          </div>

          <div>
            <Label>Notes (optional)</Label>
            <input value={form.notes} onChange={e => set('notes', e.target.value)} style={inputStyle} />
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <button onClick={onClose} style={{ flex: 1, padding: '9px', borderRadius: 8, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: ff }}>
              Cancel
            </button>
            <button onClick={handleSave} disabled={!form.asset || !form.quantity || isSaving}
              style={{ flex: 2, padding: '9px', borderRadius: 8, background: 'linear-gradient(135deg, #7c3aed, #5b21b6)', border: 'none', color: 'white', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: ff, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <Check size={14} /> {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function TransactionsTab() {
  const qc = useQueryClient();
  const { data: user } = useQuery({ queryKey: ['user'], queryFn: () => base44.auth.me() });

  const emptyForm = { asset: '', type: 'buy', quantity: '', price_per_unit: '', date: new Date().toISOString().slice(0, 10), notes: '' };
  const [form, setForm] = useState(emptyForm);
  const [walletInput, setWalletInput] = useState('');
  const [walletSaved, setWalletSaved] = useState(false);
  const [editingTxn, setEditingTxn] = useState(null);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const { data: txns = [] } = useQuery({
    queryKey: ['transactions'],
    queryFn: () => base44.entities.Transaction.list('-date'),
  });

  const createTxn = useMutation({
    mutationFn: data => base44.entities.Transaction.create(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['transactions'] }); setForm(emptyForm); },
  });

  const updateTxn = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Transaction.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['transactions'] }); setEditingTxn(null); },
  });

  const deleteTxn = useMutation({
    mutationFn: id => base44.entities.Transaction.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['transactions'] }),
  });

  const handleSubmit = () => {
    if (!form.asset || !form.quantity) return;
    const qty = parseFloat(form.quantity) || 0;
    const price = parseFloat(form.price_per_unit) || 0;
    createTxn.mutate({
      user_email: user?.email ?? '',
      asset: form.asset.toUpperCase().trim(),
      type: form.type,
      quantity: qty,
      price_per_unit: price,
      total_value: qty * price,
      date: form.date,
      notes: form.notes || '',
      source: 'manual',
    });
  };

  const handleWalletSave = () => {
    if (!walletInput.trim()) return;
    setWalletSaved(true);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      <AnimatePresence>
        {editingTxn && (
          <EditModal
            txn={editingTxn}
            onClose={() => setEditingTxn(null)}
            onSave={data => updateTxn.mutate({ id: editingTxn.id, data })}
            isSaving={updateTxn.isPending}
          />
        )}
      </AnimatePresence>

      {/* Option A — Manual Entry */}
      <div style={card}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(139,92,246,0.7)', textTransform: 'uppercase', marginBottom: 14 }}>Manual Entry</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 120 }}>
              <Label>Asset</Label>
              <input placeholder="BTC" value={form.asset} onChange={e => set('asset', e.target.value)} style={inputStyle} />
            </div>
            <div style={{ flex: 1, minWidth: 140 }}>
              <Label>Date</Label>
              <input type="date" value={form.date} onChange={e => set('date', e.target.value)} style={{ ...inputStyle, colorScheme: 'dark' }} />
            </div>
          </div>

          <div>
            <Label>Type</Label>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {TYPES.map(t => (
                <button key={t} onClick={() => set('type', t)} style={{
                  padding: '5px 12px', borderRadius: 999, fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: ff,
                  background: form.type === t ? `${TYPE_COLORS[t]}22` : 'rgba(255,255,255,0.04)',
                  border: form.type === t ? `1px solid ${TYPE_COLORS[t]}60` : '1px solid rgba(255,255,255,0.08)',
                  color: form.type === t ? TYPE_COLORS[t] : 'rgba(255,255,255,0.4)',
                }}>{TYPE_LABELS[t]}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 120 }}>
              <Label>Quantity</Label>
              <input type="number" placeholder="0.00" value={form.quantity} onChange={e => set('quantity', e.target.value)} style={inputStyle} />
            </div>
            <div style={{ flex: 1, minWidth: 140 }}>
              <Label>Price per Unit (USD)</Label>
              <input type="number" placeholder="0.00" value={form.price_per_unit} onChange={e => set('price_per_unit', e.target.value)} style={inputStyle} />
            </div>
          </div>

          <div>
            <Label>Notes (optional)</Label>
            <input placeholder="Add a note..." value={form.notes} onChange={e => set('notes', e.target.value)} style={inputStyle} />
          </div>

          <button onClick={handleSubmit} disabled={!form.asset || !form.quantity || createTxn.isPending}
            style={{ padding: '10px', borderRadius: 10, background: 'linear-gradient(135deg, #7c3aed, #5b21b6)', border: 'none', color: 'white', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: ff, marginTop: 4 }}>
            {createTxn.isPending ? 'Adding...' : 'Add Transaction'}
          </button>
        </div>
      </div>

      {/* Option B — Wallet Import */}
      <div style={card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <Wallet size={14} color="#a78bfa" />
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(139,92,246,0.7)', textTransform: 'uppercase' }}>Wallet Import</div>
        </div>
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', margin: '0 0 12px', lineHeight: 1.6 }}>
          We'll read your public on-chain transactions. Your keys are never touched.
        </p>
        {walletSaved ? (
          <div style={{ padding: '10px 14px', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 10, fontSize: 12, color: '#22c55e', fontWeight: 600 }}>
            ✓ Wallet address saved. Import coming soon.
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 8 }}>
            <input placeholder="0x... or bc1..." value={walletInput} onChange={e => setWalletInput(e.target.value)}
              style={{ ...inputStyle, flex: 1 }} />
            <button onClick={handleWalletSave} style={{ padding: '8px 16px', borderRadius: 8, background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.35)', color: '#a78bfa', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: ff, whiteSpace: 'nowrap' }}>
              Connect Wallet
            </button>
          </div>
        )}
      </div>

      {/* Transaction History */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.5)', marginBottom: 10 }}>
          Transaction History ({txns.length})
        </div>
        {txns.length === 0 ? (
          <div style={{ ...card, textAlign: 'center', padding: 32, color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>No transactions yet.</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {txns.map(t => (
              <motion.div key={t.id} layout
                style={{ background: '#111020', border: '1px solid rgba(139,92,246,0.12)', borderRadius: '0.875rem', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', minWidth: 80 }}>{t.date}</div>
                <div style={{ fontWeight: 800, fontSize: 12, minWidth: 50 }}>{t.asset}</div>
                <div style={{ padding: '2px 8px', borderRadius: 999, fontSize: 10, fontWeight: 800, background: `${TYPE_COLORS[t.type]}18`, color: TYPE_COLORS[t.type], border: `1px solid ${TYPE_COLORS[t.type]}40` }}>
                  {TYPE_LABELS[t.type]}
                </div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', minWidth: 60 }}>{t.quantity}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', minWidth: 70 }}>${Number(t.price_per_unit || 0).toLocaleString()}</div>
                <div style={{ fontSize: 12, fontWeight: 700, flex: 1 }}>${Number(t.total_value || 0).toLocaleString()}</div>
                {t.notes && <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', flex: 2 }}>{t.notes}</div>}

                {/* Action buttons */}
                <div style={{ display: 'flex', gap: 2, flexShrink: 0 }}>
                  <button onClick={() => setEditingTxn(t)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.2)', padding: 4, display: 'flex' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#a78bfa'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.2)'}>
                    <Pencil size={13} />
                  </button>
                  <button onClick={() => deleteTxn.mutate(t.id)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.2)', padding: 4, display: 'flex' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#ef4444'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.2)'}>
                    <Trash2 size={13} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}