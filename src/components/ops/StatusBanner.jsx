export default function StatusBanner({ report }) {
  if (!report) {
    return (
      <div style={{ padding: '1rem 1.25rem', borderRadius: '0.75rem', background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.15)', color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem' }}>
        No operations report yet. First report will generate at 9:00 AM.
      </div>
    );
  }

  const configs = {
    all_clear: { icon: '✅', label: 'All Clear — All systems operating normally', bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.25)', color: '#10b981' },
    attention_needed: { icon: '⚠️', label: 'Attention Needed — Review the items below', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)', color: '#f59e0b' },
    critical: { icon: '🚨', label: 'Critical Issue — Action required today', bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.28)', color: '#ef4444' },
  };
  const cfg = configs[report.overall_status] || configs.attention_needed;

  return (
    <div style={{ padding: '1rem 1.25rem', borderRadius: '0.75rem', background: cfg.bg, border: `1px solid ${cfg.border}` }}>
      <div style={{ fontSize: '0.95rem', fontWeight: 700, color: cfg.color }}>
        {cfg.icon} {cfg.label}
      </div>
      <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.32)', marginTop: '0.3rem' }}>
        Report from {new Date(report.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
      </div>
    </div>
  );
}