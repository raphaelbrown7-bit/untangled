import { Button } from "@/components/ui/button";
import { Pencil, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const PRIORITY_COLORS = {
  Critical: { bg: 'rgba(239,68,68,0.15)', text: '#ef4444', border: 'rgba(239,68,68,0.3)' },
  High: { bg: 'rgba(245,158,11,0.15)', text: '#f59e0b', border: 'rgba(245,158,11,0.3)' },
  Medium: { bg: 'rgba(140,90,255,0.15)', text: '#8C5AFF', border: 'rgba(140,90,255,0.3)' },
  Low: { bg: 'rgba(255,255,255,0.06)', text: 'rgba(255,255,255,0.5)', border: 'rgba(255,255,255,0.12)' },
};

const STATUS_COLORS = {
  Open: { bg: 'rgba(239,68,68,0.1)', text: '#ef4444' },
  'In Review': { bg: 'rgba(245,158,11,0.1)', text: '#f59e0b' },
  Fixed: { bg: 'rgba(34,197,94,0.1)', text: '#22c55e' },
  Deferred: { bg: 'rgba(255,255,255,0.05)', text: 'rgba(255,255,255,0.4)' },
};

const STATUSES = ['Open', 'In Review', 'Fixed', 'Deferred'];

export default function FeedbackCard({ feedback, onEdit, onDelete, onStatusChange }) {
  const [expanded, setExpanded] = useState(false);
  const pc = PRIORITY_COLORS[feedback.priority] || PRIORITY_COLORS.Medium;
  const sc = STATUS_COLORS[feedback.status] || STATUS_COLORS.Open;

  return (
    <div className="rounded-xl p-4" style={{ background: 'rgba(12,12,28,0.88)', border: '1px solid rgba(140,90,255,0.14)' }}>
      {/* Header row */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-3 flex-1 min-w-0 text-left"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          {expanded ? <ChevronUp size={14} style={{ color: 'rgba(255,255,255,0.4)', flexShrink: 0 }} /> : <ChevronDown size={14} style={{ color: 'rgba(255,255,255,0.4)', flexShrink: 0 }} />}
          <span className="text-white text-sm font-light truncate">{feedback.traveler_name}</span>
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(140,90,255,0.1)', color: '#8C5AFF', border: '1px solid rgba(140,90,255,0.2)', flexShrink: 0 }}>
            {feedback.section_tested}
          </span>
        </button>

        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Priority badge */}
          <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: pc.bg, color: pc.text, border: `1px solid ${pc.border}` }}>
            {feedback.priority}
          </span>

          {/* Status selector */}
          <select
            value={feedback.status}
            onChange={(e) => onStatusChange(e.target.value)}
            className="text-xs rounded-full px-2 py-0.5 font-medium cursor-pointer"
            style={{ background: sc.bg, color: sc.text, border: '1px solid transparent' }}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          {/* Owner */}
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.08)' }}>
            {feedback.owner}
          </span>

          <Button variant="ghost" size="icon" onClick={onEdit} style={{ color: 'rgba(255,255,255,0.35)', width: 28, height: 28 }}>
            <Pencil size={12} />
          </Button>
          <Button variant="ghost" size="icon" onClick={onDelete} style={{ color: 'rgba(239,68,68,0.5)', width: 28, height: 28 }}>
            <Trash2 size={12} />
          </Button>
        </div>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div className="mt-4 pt-4 space-y-3" style={{ borderTop: '1px solid rgba(140,90,255,0.12)' }}>
          {[
            { label: 'What worked?', value: feedback.what_worked },
            { label: 'What confused them?', value: feedback.what_confused },
            { label: 'What made them feel calm?', value: feedback.what_felt_calm },
            { label: 'What made them feel overwhelmed?', value: feedback.what_overwhelmed },
            { label: 'Suggested improvement', value: feedback.suggested_improvement },
          ].filter((f) => f.value).map(({ label, value }) => (
            <div key={label}>
              <span className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</span>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>{value}</p>
            </div>
          ))}
          {feedback.test_date && (
            <div className="text-xs pt-2" style={{ color: 'rgba(255,255,255,0.3)' }}>
              Tested: {new Date(feedback.test_date).toLocaleDateString()}
            </div>
          )}
        </div>
      )}
    </div>
  );
}