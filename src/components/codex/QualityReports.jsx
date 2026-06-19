import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import QualityReportForm from '@/components/codex/QualityReportForm';

const RISK_COLORS = {
  Critical: { bg: 'rgba(239,68,68,0.15)', text: '#ef4444' },
  High: { bg: 'rgba(245,158,11,0.15)', text: '#f59e0b' },
  Medium: { bg: 'rgba(140,90,255,0.15)', text: '#8C5AFF' },
  Low: { bg: 'rgba(255,255,255,0.06)', text: 'rgba(255,255,255,0.5)' },
};

const STATUS_COLORS = {
  Draft: { bg: 'rgba(255,255,255,0.05)', text: 'rgba(255,255,255,0.4)' },
  'In Progress': { bg: 'rgba(245,158,11,0.1)', text: '#f59e0b' },
  Completed: { bg: 'rgba(34,197,94,0.1)', text: '#22c55e' },
  Archived: { bg: 'rgba(255,255,255,0.03)', text: 'rgba(255,255,255,0.3)' },
};

export default function QualityReports() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [expandedIds, setExpandedIds] = useState(new Set());

  const queryClient = useQueryClient();

  const { data: reports = [], isLoading } = useQuery({
    queryKey: ['qualityReports'],
    queryFn: () => base44.entities.QualityReport.list('-created_date'),
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.QualityReport.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['qualityReports'] });
      setShowForm(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.QualityReport.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['qualityReports'] });
      setShowForm(false);
      setEditing(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.QualityReport.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['qualityReports'] }),
  });

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-light text-white mb-1">Quality Reports</h2>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.42)' }}>
            {reports.length} reports · {reports.filter((r) => r.status === 'In Progress' || r.status === 'Draft').length} active
          </p>
        </div>
        <Button
          onClick={() => { setEditing(null); setShowForm(!showForm); }}
          className="gap-2"
          style={{ background: '#8C5AFF', color: 'white', borderRadius: '0.75rem' }}
        >
          <Plus size={15} />
          New Report
        </Button>
      </div>

      {showForm && (
        <QualityReportForm
          initial={editing}
          onSubmit={(data) => {
            if (editing) {
              updateMutation.mutate({ id: editing.id, data });
            } else {
              createMutation.mutate(data);
            }
          }}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}

      {isLoading ? (
        <p className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>Loading reports...</p>
      ) : reports.length === 0 ? (
        <p className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>No quality reports yet.</p>
      ) : (
        <div className="space-y-3">
          {reports.map((report) => {
            const isExpanded = expandedIds.has(report.id);
            const rc = RISK_COLORS[report.risk] || RISK_COLORS.Medium;
            const sc = STATUS_COLORS[report.status] || STATUS_COLORS.Draft;

            return (
              <div key={report.id} className="rounded-xl p-4" style={{ background: 'rgba(12,12,28,0.88)', border: '1px solid rgba(140,90,255,0.14)' }}>
                {/* Header */}
                <div className="flex items-center justify-between gap-3">
                  <button
                    onClick={() => toggleExpand(report.id)}
                    className="flex items-center gap-3 flex-1 min-w-0 text-left"
                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    {isExpanded ? <ChevronUp size={14} style={{ color: 'rgba(255,255,255,0.4)', flexShrink: 0 }} /> : <ChevronDown size={14} style={{ color: 'rgba(255,255,255,0.4)', flexShrink: 0 }} />}
                    <span className="text-white text-sm font-light truncate">{report.title}</span>
                  </button>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: rc.bg, color: rc.text }}>
                      {report.risk} risk
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: sc.bg, color: sc.text }}>
                      {report.status}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      {report.owner}
                    </span>
                    <Button variant="ghost" size="icon" onClick={() => { setEditing(report); setShowForm(true); }} style={{ color: 'rgba(255,255,255,0.35)', width: 28, height: 28 }}>
                      <Pencil size={12} />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(report.id)} style={{ color: 'rgba(239,68,68,0.5)', width: 28, height: 28 }}>
                      <Trash2 size={12} />
                    </Button>
                  </div>
                </div>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="mt-4 pt-4 space-y-3" style={{ borderTop: '1px solid rgba(140,90,255,0.12)' }}>
                    {[
                      { label: 'Current Position', value: report.current_position },
                      { label: 'What Changed', value: report.what_changed },
                      { label: 'Why It Changed', value: report.why_changed },
                      { label: 'Implementation', value: report.implementation },
                      { label: 'Next Step', value: report.next_step },
                    ].filter((f) => f.value).map(({ label, value }) => (
                      <div key={label}>
                        <span className="block text-xs mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</span>
                        <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>{value}</p>
                      </div>
                    ))}
                    {report.report_date && (
                      <div className="text-xs pt-2" style={{ color: 'rgba(255,255,255,0.3)' }}>
                        {new Date(report.report_date).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}