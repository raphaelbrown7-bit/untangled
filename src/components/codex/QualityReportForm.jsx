import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { X } from 'lucide-react';

const OWNERS = ['Design', 'AI', 'Finance', 'Quality', 'Codex', 'Business'];
const RISKS = ['Low', 'Medium', 'High', 'Critical'];
const STATUSES = ['Draft', 'In Progress', 'Completed', 'Archived'];

export default function QualityReportForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || {
    title: '',
    current_position: '',
    what_changed: '',
    why_changed: '',
    implementation: '',
    owner: 'Quality',
    risk: 'Medium',
    status: 'Draft',
    next_step: '',
    report_date: new Date().toISOString().split('T')[0],
  });

  const handleChange = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  const inputClass = "w-full rounded-lg px-3 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#8C5AFF] transition-colors";
  const inputStyle = { background: 'rgba(7,8,22,0.6)', border: '1px solid rgba(140,90,255,0.18)' };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl p-6 space-y-4" style={{ background: 'rgba(12,12,28,0.88)', border: '1px solid rgba(140,90,255,0.25)' }}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'rgba(140,90,255,0.65)' }}>
          {initial ? 'Edit Report' : 'New Quality Report'}
        </h3>
        <button type="button" onClick={onCancel} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.35)' }}>
          <X size={15} />
        </button>
      </div>

      {/* Title */}
      <div>
        <label className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>Title</label>
        <input className={inputClass} style={inputStyle} value={form.title} onChange={(e) => handleChange('title', e.target.value)} placeholder="Report title" required />
      </div>

      {/* Body fields */}
      {[
        { field: 'current_position', label: 'Current Position', placeholder: 'Where are we now?' },
        { field: 'what_changed', label: 'What Changed', placeholder: 'What changed?' },
        { field: 'why_changed', label: 'Why It Changed', placeholder: 'Why did it change?' },
        { field: 'implementation', label: 'How It Will Be Implemented', placeholder: 'Implementation plan' },
        { field: 'next_step', label: 'Next Step', placeholder: 'What happens next?' },
      ].map(({ field, label, placeholder }) => (
        <div key={field}>
          <label className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</label>
          <textarea className={inputClass} style={{ ...inputStyle, minHeight: '56px', resize: 'vertical' }} value={form[field] || ''} onChange={(e) => handleChange(field, e.target.value)} placeholder={placeholder} rows={2} />
        </div>
      ))}

      {/* Row: Owner + Risk + Status + Date */}
      <div className="grid grid-cols-4 gap-3">
        <div>
          <label className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>Owner</label>
          <select className={inputClass} style={inputStyle} value={form.owner} onChange={(e) => handleChange('owner', e.target.value)}>
            {OWNERS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>Risk</label>
          <select className={inputClass} style={inputStyle} value={form.risk} onChange={(e) => handleChange('risk', e.target.value)}>
            {RISKS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>Status</label>
          <select className={inputClass} style={inputStyle} value={form.status} onChange={(e) => handleChange('status', e.target.value)}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>Date</label>
          <input type="date" className={inputClass} style={inputStyle} value={form.report_date || ''} onChange={(e) => handleChange('report_date', e.target.value)} />
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel} style={{ borderColor: 'rgba(140,90,255,0.18)', color: 'rgba(255,255,255,0.5)' }}>
          Cancel
        </Button>
        <Button type="submit" style={{ background: '#8C5AFF', color: 'white' }}>
          {initial ? 'Update' : 'Save'}
        </Button>
      </div>
    </form>
  );
}