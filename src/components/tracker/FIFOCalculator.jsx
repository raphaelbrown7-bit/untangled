import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Download } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';
const card = { background: '#111020', border: '1px solid rgba(139,92,246,0.15)', borderRadius: '1rem', padding: '20px' };
const fmt = (n, dec = 2) => n == null ? '—' : Number(n).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const fmtUSD = n => n == null ? '—' : '$' + fmt(n);

function computeFIFO(buys, sellQty, salePrice, saleDate) {
  // Sort buys oldest first
  const sorted = [...buys].sort((a, b) => new Date(a.date) - new Date(b.date));
  let remaining = parseFloat(sellQty);
  const lots = [];

  for (const buy of sorted) {
    if (remaining <= 0) break;
    const available = parseFloat(buy.quantity);
    const used = Math.min(available, remaining);
    const costBasis = used * parseFloat(buy.price_per_unit);
    const proceeds = used * parseFloat(salePrice);
    const gain = proceeds - costBasis;
    const days = Math.floor((new Date(saleDate) - new Date(buy.date)) / (1000 * 60 * 60 * 24));
    lots.push({
      date: buy.date,
      quantityUsed: used,
      costBasis,
      proceeds,
      gain,
      days,
      term: days >= 365 ? 'Long Term' : 'Short Term',
    });
    remaining -= used;
  }

  return lots;
}

function exportCSV(lots, asset) {
  const headers = ['Lot Date', 'Quantity Used', 'Cost Basis', 'Proceeds', 'Gain/Loss', 'Days', 'Term'];
  const rows = lots.map(l => [l.date, l.quantityUsed, l.costBasis.toFixed(2), l.proceeds.toFixed(2), l.gain.toFixed(2), l.days, l.term]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = `FIFO_${asset}_${new Date().toISOString().slice(0, 10)}.csv`; a.click();
}

export default function FIFOCalculator() {
  const [selectedAsset, setSelectedAsset] = useState('');
  const [sellQty, setSellQty] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [saleDate, setSaleDate] = useState(new Date().toISOString().slice(0, 10));
  const [results, setResults] = useState(null);

  const { data: txns = [] } = useQuery({
    queryKey: ['transactions'],
    queryFn: () => base44.entities.Transaction.list('-date'),
  });

  const assets = useMemo(() => [...new Set(txns.filter(t => t.type === 'buy').map(t => t.asset))], [txns]);

  const buysForAsset = useMemo(() =>
    txns.filter(t => t.asset === selectedAsset && t.type === 'buy'),
    [txns, selectedAsset]);

  const totalBought = buysForAsset.reduce((s, t) => s + parseFloat(t.quantity || 0), 0);

  const handleCalculate = () => {
    const lots = computeFIFO(buysForAsset, sellQty, salePrice, saleDate);
    setResults(lots);
  };

  const totalProceeds = results ? results.reduce((s, l) => s + l.proceeds, 0) : 0;
  const totalCost = results ? results.reduce((s, l) => s + l.costBasis, 0) : 0;
  const totalGain = results ? results.reduce((s, l) => s + l.gain, 0) : 0;
  const stGain = results ? results.filter(l => l.term === 'Short Term').reduce((s, l) => s + l.gain, 0) : 0;
  const ltGain = results ? results.filter(l => l.term === 'Long Term').reduce((s, l) => s + l.gain, 0) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={card}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(139,92,246,0.7)', textTransform: 'uppercase', marginBottom: 16 }}>
          FIFO Calculator — First In, First Out
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Asset selector */}
          <div>
            <Label>Select Asset</Label>
            <select value={selectedAsset} onChange={e => { setSelectedAsset(e.target.value); setResults(null); }}
              style={{ ...inputStyle, cursor: 'pointer' }}>
              <option value="">— Choose asset —</option>
              {assets.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>

          {selectedAsset && (
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', padding: '6px 10px', background: 'rgba(139,92,246,0.06)', borderRadius: 8 }}>
              Total bought: <strong style={{ color: '#a78bfa' }}>{fmt(totalBought, 4)} {selectedAsset}</strong> across {buysForAsset.length} buy transaction(s)
            </div>
          )}

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 120 }}>
              <Label>Quantity to Sell</Label>
              <input type="number" placeholder="0.00" value={sellQty} onChange={e => setSellQty(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ flex: 1, minWidth: 140 }}>
              <Label>Sale Price per Unit (USD)</Label>
              <input type="number" placeholder="0.00" value={salePrice} onChange={e => setSalePrice(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ flex: 1, minWidth: 140 }}>
              <Label>Sale Date</Label>
              <input type="date" value={saleDate} onChange={e => setSaleDate(e.target.value)} style={{ ...inputStyle, colorScheme: 'dark' }} />
            </div>
          </div>

          <button onClick={handleCalculate} disabled={!selectedAsset || !sellQty || !salePrice}
            style={{ padding: '10px', borderRadius: 10, background: 'linear-gradient(135deg, #7c3aed, #5b21b6)', border: 'none', color: 'white', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: ff }}>
            Calculate FIFO
          </button>
        </div>
      </div>

      {/* Results */}
      {results && results.length > 0 && (
        <>
          {/* Lot breakdown */}
          <div style={card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(139,92,246,0.7)', textTransform: 'uppercase' }}>Lot Breakdown</div>
              <button onClick={() => exportCSV(results, selectedAsset)} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '5px 12px', borderRadius: 8, background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.3)', color: '#a78bfa', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: ff }}>
                <Download size={12} /> Export CSV
              </button>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}>
                <thead>
                  <tr>
                    {['Lot Date', 'Qty Used', 'Cost Basis', 'Proceeds', 'Gain / Loss', 'Days', 'Term'].map(h => (
                      <th key={h} style={{ textAlign: 'left', padding: '6px 8px', color: 'rgba(139,92,246,0.6)', fontWeight: 700, fontSize: 9, letterSpacing: '0.08em', textTransform: 'uppercase', borderBottom: '1px solid rgba(139,92,246,0.12)', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.map((lot, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={td}>{lot.date}</td>
                      <td style={td}>{fmt(lot.quantityUsed, 4)}</td>
                      <td style={td}>{fmtUSD(lot.costBasis)}</td>
                      <td style={td}>{fmtUSD(lot.proceeds)}</td>
                      <td style={{ ...td, color: lot.gain >= 0 ? '#22c55e' : '#ef4444', fontWeight: 700 }}>
                        {lot.gain >= 0 ? '+' : ''}{fmtUSD(lot.gain)}
                      </td>
                      <td style={td}>{lot.days}d</td>
                      <td style={{ ...td }}>
                        <span style={{ padding: '2px 7px', borderRadius: 999, fontSize: 9, fontWeight: 800, background: lot.term === 'Long Term' ? 'rgba(34,197,94,0.1)' : 'rgba(234,179,8,0.1)', color: lot.term === 'Long Term' ? '#22c55e' : '#eab308' }}>
                          {lot.term}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary */}
          <div style={{ ...card, background: '#0e0c1e' }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(139,92,246,0.7)', textTransform: 'uppercase', marginBottom: 14 }}>Summary</div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
              {[
                { label: 'Total Proceeds', value: fmtUSD(totalProceeds) },
                { label: 'Total Cost Basis', value: fmtUSD(totalCost) },
                { label: 'Total Realized Gain/Loss', value: (totalGain >= 0 ? '+' : '') + fmtUSD(totalGain), color: totalGain >= 0 ? '#22c55e' : '#ef4444' },
                { label: 'Short-Term Gain/Loss', value: (stGain >= 0 ? '+' : '') + fmtUSD(stGain), color: stGain >= 0 ? '#22c55e' : '#ef4444' },
                { label: 'Long-Term Gain/Loss', value: (ltGain >= 0 ? '+' : '') + fmtUSD(ltGain), color: ltGain >= 0 ? '#22c55e' : '#ef4444' },
              ].map(item => (
                <div key={item.label} style={{ flex: 1, minWidth: 120, background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '12px 14px' }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: 'rgba(139,92,246,0.6)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>{item.label}</div>
                  <div style={{ fontSize: 15, fontWeight: 900, color: item.color || 'white' }}>{item.value}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)', lineHeight: 1.6 }}>
              ⚠️ This is for informational purposes only. Consult a tax professional for advice.
            </div>
          </div>
        </>
      )}

      {results && results.length === 0 && (
        <div style={{ ...card, textAlign: 'center', color: 'rgba(255,255,255,0.35)', fontSize: 13 }}>
          Not enough buy transactions found for this asset.
        </div>
      )}
    </div>
  );
}

const inputStyle = { width: '100%', padding: '8px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.18)', borderRadius: 8, color: 'white', fontSize: 13, fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif', outline: 'none', boxSizing: 'border-box' };
const td = { padding: '7px 8px', color: 'rgba(255,255,255,0.75)' };
function Label({ children }) {
  return <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(139,92,246,0.65)', textTransform: 'uppercase', marginBottom: 4 }}>{children}</div>;
}