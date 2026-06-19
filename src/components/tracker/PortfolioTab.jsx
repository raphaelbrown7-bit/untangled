import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, TrendingUp, TrendingDown, Star } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';

const ASSET_EMOJI = { BTC: '🟠', ETH: '🔷', SOL: '🟣' };
const emoji = a => ASSET_EMOJI[a?.toUpperCase()] || '🪙';

const card = { background: '#111020', border: '1px solid rgba(139,92,246,0.15)', borderRadius: '1rem', padding: '16px' };

const fmt = (n, dec = 2) => n == null ? '—' : Number(n).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const fmtUSD = n => n == null ? '—' : '$' + fmt(n);

function StatCard({ label, value, sub, color }) {
  return (
    <div style={{ ...card, flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(139,92,246,0.7)', marginBottom: 6, textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 900, color: color || 'white' }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

function AddHoldingModal({ onClose, onSave }) {
  const [form, setForm] = useState({ asset: '', total_quantity: '', avg_cost_basis: '', current_price: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const { data: user } = useQuery({ queryKey: ['user'], queryFn: () => base44.auth.me() });

  const handleSave = () => {
    const qty = parseFloat(form.total_quantity) || 0;
    const cost = parseFloat(form.avg_cost_basis) || 0;
    const price = parseFloat(form.current_price) || 0;
    const totalCost = qty * cost;
    const currentValue = qty * price;
    const gain = currentValue - totalCost;
    const gainPct = totalCost > 0 ? (gain / totalCost) * 100 : 0;
    onSave({
      user_email: user?.email || '',
      asset: form.asset.toUpperCase(),
      total_quantity: qty,
      avg_cost_basis: cost,
      current_price: price,
      total_cost: totalCost,
      current_value: currentValue,
      unrealized_gain: gain,
      unrealized_gain_pct: gainPct,
      last_updated: new Date().toISOString(),
    });
  };

  const fields = [
    { key: 'asset', label: 'Asset (e.g. BTC)', type: 'text' },
    { key: 'total_quantity', label: 'Quantity', type: 'number' },
    { key: 'avg_cost_basis', label: 'Avg Buy Price (USD)', type: 'number' },
    { key: 'current_price', label: 'Current Price (USD)', type: 'number' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}>
      <motion.div initial={{ scale: 0.95, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 16 }}
        onClick={e => e.stopPropagation()}
        style={{ width: '100%', maxWidth: 400, background: '#111020', border: '1px solid rgba(139,92,246,0.25)', borderRadius: '1.25rem', padding: 24, fontFamily: ff }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <span style={{ fontWeight: 700, fontSize: 15 }}>Add Holding</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }}><X size={16} /></button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {fields.map(f => (
            <div key={f.key}>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(139,92,246,0.7)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>{f.label}</div>
              <input type={f.type} value={form[f.key]} onChange={e => set(f.key, e.target.value)}
                style={{ width: '100%', padding: '8px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 8, color: 'white', fontSize: 13, fontFamily: ff, outline: 'none', boxSizing: 'border-box' }} />
            </div>
          ))}
        </div>
        <button onClick={handleSave} disabled={!form.asset || !form.total_quantity}
          style={{ marginTop: 20, width: '100%', padding: '10px', borderRadius: 10, background: 'linear-gradient(135deg, #7c3aed, #5b21b6)', border: 'none', color: 'white', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: ff }}>
          Save Holding
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function PortfolioTab() {
  const [showAdd, setShowAdd] = useState(false);
  const [editingPrice, setEditingPrice] = useState({});
  const qc = useQueryClient();

  const { data: holdings = [], isLoading } = useQuery({
    queryKey: ['holdings'],
    queryFn: () => base44.entities.Holding.list('-last_updated'),
  });

  const createHolding = useMutation({
    mutationFn: data => base44.entities.Holding.create(data),
    onSuccess: () => { qc.invalidateQueries(['holdings']); setShowAdd(false); },
  });

  const updateHolding = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Holding.update(id, data),
    onSuccess: () => qc.invalidateQueries(['holdings']),
  });

  const totalValue = holdings.reduce((s, h) => s + (h.current_value || 0), 0);
  const totalGain = holdings.reduce((s, h) => s + (h.unrealized_gain || 0), 0);
  const best = holdings.reduce((b, h) => (!b || (h.unrealized_gain_pct || 0) > (b.unrealized_gain_pct || 0)) ? h : b, null);

  const handlePriceBlur = (holding) => {
    const newPrice = parseFloat(editingPrice[holding.id]);
    if (!newPrice || newPrice === holding.current_price) { setEditingPrice(p => { const n = { ...p }; delete n[holding.id]; return n; }); return; }
    const currentValue = holding.total_quantity * newPrice;
    const gain = currentValue - (holding.total_cost || 0);
    const gainPct = (holding.total_cost || 0) > 0 ? (gain / holding.total_cost) * 100 : 0;
    updateHolding.mutate({ id: holding.id, data: { current_price: newPrice, current_value: currentValue, unrealized_gain: gain, unrealized_gain_pct: gainPct, last_updated: new Date().toISOString() } });
    setEditingPrice(p => { const n = { ...p }; delete n[holding.id]; return n; });
  };

  if (isLoading) return <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)', padding: 40 }}>Loading...</div>;

  return (
    <div>
      {/* Summary Cards */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <StatCard label="Total Portfolio Value" value={fmtUSD(totalValue)} />
        <StatCard label="Total Gain / Loss" value={fmtUSD(totalGain)} color={totalGain >= 0 ? '#22c55e' : '#ef4444'} sub={totalGain >= 0 ? '▲ Unrealized' : '▼ Unrealized'} />
        <StatCard label="Best Performer" value={best ? `${emoji(best.asset)} ${best.asset}` : '—'} sub={best ? `+${fmt(best.unrealized_gain_pct)}%` : ''} color="#a78bfa" />
      </div>

      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>Holdings ({holdings.length})</span>
        <button onClick={() => setShowAdd(true)} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 14px', borderRadius: 999, background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.35)', color: '#a78bfa', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: ff }}>
          <Plus size={13} /> Add Holding
        </button>
      </div>

      {holdings.length === 0 ? (
        <div style={{ ...card, textAlign: 'center', padding: 40, color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
          No holdings yet. Add your first asset above.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {holdings.map(h => {
            const isPos = (h.unrealized_gain || 0) >= 0;
            const pct = Math.min(Math.abs(h.unrealized_gain_pct || 0), 100);
            const priceVal = holding => editingPrice[holding.id] != null ? editingPrice[holding.id] : (holding.current_price || '');
            return (
              <div key={h.id} style={{ ...card, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                {/* Asset */}
                <div style={{ minWidth: 70, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 18 }}>{emoji(h.asset)}</span>
                  <span style={{ fontWeight: 800, fontSize: 13 }}>{h.asset}</span>
                </div>
                {/* Qty */}
                <div style={{ minWidth: 70 }}>
                  <div style={{ fontSize: 9, color: 'rgba(139,92,246,0.6)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Qty</div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{fmt(h.total_quantity, 4)}</div>
                </div>
                {/* Avg Cost */}
                <div style={{ minWidth: 80 }}>
                  <div style={{ fontSize: 9, color: 'rgba(139,92,246,0.6)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Avg Cost</div>
                  <div style={{ fontSize: 12 }}>{fmtUSD(h.avg_cost_basis)}</div>
                </div>
                {/* Current Price — editable */}
                <div style={{ minWidth: 90 }}>
                  <div style={{ fontSize: 9, color: 'rgba(139,92,246,0.6)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Current Price</div>
                  <input
                    type="number"
                    value={priceVal(h)}
                    onChange={e => setEditingPrice(p => ({ ...p, [h.id]: e.target.value }))}
                    onBlur={() => handlePriceBlur(h)}
                    onKeyDown={e => e.key === 'Enter' && handlePriceBlur(h)}
                    style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 6, padding: '3px 6px', color: 'white', fontSize: 12, fontFamily: ff, outline: 'none' }}
                  />
                </div>
                {/* Value */}
                <div style={{ minWidth: 80 }}>
                  <div style={{ fontSize: 9, color: 'rgba(139,92,246,0.6)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Value</div>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>{fmtUSD(h.current_value)}</div>
                </div>
                {/* Gain */}
                <div style={{ minWidth: 90, flex: 1 }}>
                  <div style={{ fontSize: 9, color: 'rgba(139,92,246,0.6)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Gain / Loss</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: isPos ? '#22c55e' : '#ef4444' }}>
                    {isPos ? '+' : ''}{fmtUSD(h.unrealized_gain)} ({isPos ? '+' : ''}{fmt(h.unrealized_gain_pct)}%)
                  </div>
                  <div style={{ marginTop: 4, height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 999, overflow: 'hidden', width: '100%' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: isPos ? '#22c55e' : '#ef4444', borderRadius: 999 }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <AnimatePresence>
        {showAdd && <AddHoldingModal onClose={() => setShowAdd(false)} onSave={data => createHolding.mutate(data)} />}
      </AnimatePresence>
    </div>
  );
}