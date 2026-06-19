import { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, AlertCircle, Flag, CheckCircle2, Search, ChevronDown } from 'lucide-react';

const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';

const SEVERITY_CONFIG = {
  critical: { color: '#ef4444', bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.28)', label: 'Critical' },
  high:     { color: '#f97316', bg: 'rgba(249,115,22,0.12)', border: 'rgba(249,115,22,0.28)', label: 'High' },
  medium:   { color: '#eab308', bg: 'rgba(234,179,8,0.12)',  border: 'rgba(234,179,8,0.28)',  label: 'Medium' },
  low:      { color: '#6b7280', bg: 'rgba(107,114,128,0.12)', border: 'rgba(107,114,128,0.28)', label: 'Low' },
};

const STATUS_CONFIG = {
  open:      { color: '#ef4444', bg: 'rgba(239,68,68,0.1)',  label: 'Open' },
  in_review: { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',  label: 'In Review' },
  resolved:  { color: '#22c55e', bg: 'rgba(34,197,94,0.1)',   label: 'Resolved' },
};

const FILTERS = [
  { key: 'all',      label: 'All' },
  { key: 'open',     label: 'Open' },
  { key: 'resolved', label: 'Resolved' },
  { key: 'critical', label: 'Critical' },
  { key: 'high',     label: 'High' },
  { key: 'medium',   label: 'Medium' },
  { key: 'low',      label: 'Low' },
];

function SeverityPill({ severity }) {
  const cfg = SEVERITY_CONFIG[severity] || SEVERITY_CONFIG.low;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600, color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}`, padding: '3px 10px', borderRadius: 999, whiteSpace: 'nowrap' }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: cfg.color }} />
      {cfg.label}
    </span>
  );
}

function StatusPill({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.open;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600, color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}33`, padding: '3px 10px', borderRadius: 999, whiteSpace: 'nowrap' }}>
      {cfg.label}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div style={{
      background: 'rgba(20,18,36,0.8)',
      border: `1px solid ${color}33`,
      borderRadius: '1rem',
      padding: '1.15rem 1.25rem',
      display: 'flex', alignItems: 'center', gap: '0.85rem',
      boxShadow: `0 0 20px ${color}11`,
      fontFamily: ff,
    }}>
      <div style={{
        width: 42, height: 42, borderRadius: '0.65rem',
        background: `${color}14`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <Icon size={18} color={color} />
      </div>
      <div>
        <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'rgba(255,255,255,0.38)', letterSpacing: '0.04em', marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: '1.45rem', fontWeight: 800, color: 'white', lineHeight: 1 }}>{value}</div>
      </div>
    </div>
  );
}

export default function QAMonitor() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('all');

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      try { return await base44.auth.me(); } catch { return null; }
    },
  });

  const { data: issues = [], isLoading } = useQuery({
    queryKey: ['qaIssues'],
    queryFn: () => base44.entities.QAIssueLog.list('-detected_date'),
  });

  const today = new Date().toISOString().slice(0, 10);

  const stats = useMemo(() => ({
    totalOpen: issues.filter(i => i.status === 'open').length,
    critical: issues.filter(i => i.severity === 'critical').length,
    highPriority: issues.filter(i => i.severity === 'high').length,
    resolvedToday: issues.filter(i => i.status === 'resolved' && i.resolved_date === today).length,
  }), [issues, today]);

  const filtered = useMemo(() => {
    switch (filter) {
      case 'open':     return issues.filter(i => i.status === 'open');
      case 'resolved': return issues.filter(i => i.status === 'resolved');
      case 'critical': return issues.filter(i => i.severity === 'critical');
      case 'high':     return issues.filter(i => i.severity === 'high');
      case 'medium':   return issues.filter(i => i.severity === 'medium');
      case 'low':      return issues.filter(i => i.severity === 'low');
      default:         return issues;
    }
  }, [issues, filter]);

  const resolveMutation = useMutation({
    mutationFn: (id) => base44.entities.QAIssueLog.update(id, { status: 'resolved', resolved_date: today }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['qaIssues'] }),
  });

  if (isLoading) {
    return (
      <div style={{ minHeight: '100vh', background: '#111020', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: ff }}>
        <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.88rem' }}>Loading QA data...</div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#111020', fontFamily: ff, color: 'white', padding: '2rem 1.5rem 4rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
            <Shield size={20} color="#8b5cf6" />
            <h1 style={{ fontSize: '1.55rem', fontWeight: 800, margin: 0, color: 'white' }}>QA Monitor</h1>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.38)', margin: '0 0 1.75rem', fontFamily: ff }}>
            Live issue tracking from your QA agents.
          </p>
        </motion.div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem', marginBottom: '1.75rem' }}>
          <StatCard icon={Flag}         label="Total Open Issues" value={stats.totalOpen}    color="#8b5cf6" />
          <StatCard icon={AlertCircle}  label="Critical Issues"   value={stats.critical}     color="#ef4444" />
          <StatCard icon={AlertTriangle} label="High Priority"     value={stats.highPriority} color="#f97316" />
          <StatCard icon={CheckCircle2} label="Resolved Today"    value={stats.resolvedToday} color="#22c55e" />
        </div>

        {/* Filter buttons */}
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.35rem' }}>
          {FILTERS.map(f => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                style={{
                  padding: '0.42rem 0.9rem',
                  borderRadius: '0.55rem',
                  fontSize: '0.75rem',
                  fontWeight: active ? 700 : 400,
                  cursor: 'pointer',
                  border: active ? '1px solid rgba(139,92,246,0.5)' : '1px solid rgba(255,255,255,0.1)',
                  background: active ? 'rgba(139,92,246,0.16)' : 'rgba(255,255,255,0.03)',
                  color: active ? '#c4b5fd' : 'rgba(255,255,255,0.42)',
                  transition: 'all 0.15s',
                  fontFamily: ff,
                  boxShadow: active ? '0 0 14px rgba(139,92,246,0.2)' : 'none',
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Table or Empty State */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            style={{
              background: 'rgba(20,18,36,0.7)',
              border: '1px solid rgba(139,92,246,0.18)',
              borderRadius: '1rem',
              padding: '3.5rem 2rem',
              textAlign: 'center',
              fontFamily: ff,
            }}
          >
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'rgba(34,197,94,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1.1rem',
            }}>
              <CheckCircle2 size={28} color="#22c55e" />
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'white', marginBottom: '0.35rem' }}>
              All clear — no issues detected.
            </div>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', margin: 0 }}>
              No issues match the current filter.
            </p>
          </motion.div>
        ) : (
          <div style={{
            background: 'rgba(15,13,30,0.7)',
            border: '1px solid rgba(139,92,246,0.16)',
            borderRadius: '1rem',
            overflow: 'hidden',
          }}>
            {/* Table header — hidden on mobile */}
            <div className="hidden md:flex" style={{
              padding: '0.85rem 1.2rem',
              borderBottom: '1px solid rgba(139,92,246,0.12)',
              background: 'rgba(139,92,246,0.05)',
              fontSize: '0.68rem',
              fontWeight: 700,
              color: 'rgba(255,255,255,0.35)',
              letterSpacing: '0.06em',
              fontFamily: ff,
            }}>
              <div style={{ width: 90 }}>Severity</div>
              <div style={{ width: 140 }}>Type</div>
              <div style={{ width: 110 }}>Page</div>
              <div style={{ width: 100 }}>Element</div>
              <div style={{ flex: 1 }}>Expected / Actual</div>
              <div style={{ width: 95 }}>Detected</div>
              <div style={{ width: 85 }}>Status</div>
              <div style={{ width: 120 }}>Action</div>
            </div>

            {/* Table rows */}
            {filtered.map((issue, idx) => (
              <motion.div
                key={issue.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03, duration: 0.25 }}
                style={{
                  padding: '0.85rem 1.2rem',
                  borderBottom: idx < filtered.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  fontFamily: ff,
                }}
              >
                {/* Desktop row */}
                <div className="hidden md:flex" style={{ alignItems: 'center', gap: 0 }}>
                  <div style={{ width: 90, flexShrink: 0 }}>
                    <SeverityPill severity={issue.severity} />
                  </div>
                  <div style={{ width: 140, fontSize: '0.78rem', color: 'rgba(255,255,255,0.72)', fontWeight: 500, paddingRight: 8 }}>{issue.issue_type}</div>
                  <div style={{ width: 110, fontSize: '0.73rem', color: 'rgba(255,255,255,0.35)', paddingRight: 8 }}>{issue.page}</div>
                  <div style={{ width: 100, fontSize: '0.73rem', color: '#a78bfa', fontWeight: 500, paddingRight: 8 }}>{issue.element}</div>
                  <div style={{ flex: 1, minWidth: 0, paddingRight: 12 }}>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>
                      <span style={{ color: '#22c55e', fontWeight: 600 }}>Expected:</span> {issue.expected}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>
                      <span style={{ color: '#ef4444', fontWeight: 600 }}>Actual:</span> {issue.actual}
                    </div>
                  </div>
                  <div style={{ width: 95, fontSize: '0.7rem', color: 'rgba(255,255,255,0.32)', flexShrink: 0 }}>{issue.detected_date}</div>
                  <div style={{ width: 85, flexShrink: 0 }}>
                    <StatusPill status={issue.status} />
                  </div>
                  <div style={{ width: 120, flexShrink: 0 }}>
                    {issue.status !== 'resolved' ? (
                      <button
                        onClick={() => resolveMutation.mutate(issue.id)}
                        disabled={resolveMutation.isPending}
                        style={{
                          padding: '0.35rem 0.75rem',
                          borderRadius: '0.45rem',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          border: '1px solid rgba(34,197,94,0.35)',
                          background: 'rgba(34,197,94,0.08)',
                          color: '#22c55e',
                          cursor: 'pointer',
                          fontFamily: ff,
                          transition: 'all 0.15s',
                          opacity: resolveMutation.isPending ? 0.5 : 1,
                        }}
                      >
                        Mark Resolved
                      </button>
                    ) : (
                      <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.2)', fontStyle: 'italic' }}>
                        Resolved {issue.resolved_date}
                      </span>
                    )}
                  </div>
                </div>

                {/* Mobile card */}
                <div className="md:hidden" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <SeverityPill severity={issue.severity} />
                    <StatusPill status={issue.status} />
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'white' }}>{issue.issue_type}</div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)' }}>
                    <span>📍 {issue.page}</span>
                    <span>🔗 {issue.element}</span>
                    <span>📅 {issue.detected_date}</span>
                  </div>
                  <div style={{ fontSize: '0.7rem', lineHeight: 1.5 }}>
                    <div style={{ color: '#22c55e' }}>Expected: {issue.expected}</div>
                    <div style={{ color: '#ef4444' }}>Actual: {issue.actual}</div>
                  </div>
                  {issue.status !== 'resolved' && (
                    <button
                      onClick={() => resolveMutation.mutate(issue.id)}
                      disabled={resolveMutation.isPending}
                      style={{
                        padding: '0.45rem 1rem',
                        borderRadius: '0.5rem',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        border: '1px solid rgba(34,197,94,0.35)',
                        background: 'rgba(34,197,94,0.08)',
                        color: '#22c55e',
                        cursor: 'pointer',
                        fontFamily: ff,
                        alignSelf: 'flex-start',
                      }}
                    >
                      Mark Resolved
                    </button>
                  )}
                  {issue.status === 'resolved' && (
                    <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.2)', fontStyle: 'italic' }}>
                      Resolved {issue.resolved_date}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}