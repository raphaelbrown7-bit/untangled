import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { X } from 'lucide-react';

const SECTIONS = ['Home', 'Learn', 'Act', 'Review', 'Ask Solène', 'Tracker', 'Tools', 'Journal', 'Other'];
const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];
const OWNERS = ['Design', 'AI', 'Finance', 'Quality', 'Codex', 'Business'];
const STATUSES = ['Open', 'In Review', 'Fixed', 'Deferred'];

export default function FeedbackForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || {
    traveler_name: '',
    section_tested: 'Home',
    what_worked: '',
    what_confused: '',
    what_felt_calm: '',
    what_overwhelmed: '',
    suggested_improvement: '',
    priority: 'Medium',
    owner: 'Quality',
    status: 'Open',
    test_date: new Date().toISOString().split('T')[0],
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
          {initial ? 'Edit Feedback' : 'New Feedback'}
        </h3>
        <button type="button" onClick={onCancel} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.35)' }}>
          <X size={15} />
        </button>
      </div>

      {/* Row 1: Traveler + Section + Date */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>Traveler</label>
          <input className={inputClass} style={inputStyle} value={form.traveler_name} onChange={(e) => handleChange('traveler_name', e.target.value)} placeholder="Name or ID" required />
        </div>
        <div>
          <label className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>Section</label>
          <select className={inputClass} style={inputStyle} value={form.section_tested} onChange={(e) => handleChange('section_tested', e.target.value)}>
            {SECTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>Date</label>
          <input type="date" className={inputClass} style={inputStyle} value={form.test_date || ''} onChange={(e) => handleChange('test_date', e.target.value)} />
        </div>
      </div>

      {/* Feedback fields */}
      {[
        { field: 'what_worked', label: 'What worked?' },
        { field: 'what_confused', label: 'What confused them?' },
        { field: 'what_felt_calm', label: 'What made them feel calm?' },
        { field: 'what_overwhelmed', label: 'What made them feel overwhelmed?' },
        { field: 'suggested_improvement', label: 'Suggested improvement' },
      ].map(({ field, label }) => (
        <div key={field}>
          <label className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</label>
          <textarea className={inputClass} style={{ ...inputStyle, minHeight: '56px', resize: 'vertical' }} value={form[field] || ''} onChange={(e) => handleChange(field, e.target.value)} rows={2} />
        </div>
      ))}

      {/* Row: Priority + Owner + Status */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>Priority</label>
          <select className={inputClass} style={inputStyle} value={form.priority} onChange={(e) => handleChange('priority', e.target.value)}>
            {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>Owner</label>
          <select className={inputClass} style={inputStyle} value={form.owner} onChange={(e) => handleChange('owner', e.target.value)}>
            {OWNERS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>Status</label>
          <select className={inputClass} style={inputStyle} value={form.status} onChange={(e) => handleChange('status', e.target.value)}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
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