import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const AGENTS = [
  { key: 'content_integrity',    label: 'Content Integrity',    emoji: '🔍' },
  { key: 'security_access',      label: 'Security & Access',    emoji: '🛡️' },
  { key: 'data_quality',         label: 'Data Quality',         emoji: '📊' },
  { key: 'customer_intelligence',label: 'Customer Intelligence',emoji: '🎯' },
];

const STATUS_COLORS = {
  ok:       '#10b981',
  warning:  '#f59e0b',
  critical: '#ef4444',
  info:     '#8b5cf6',
};

const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;

export default function AgentStatusCards({ logs }) {
  const [expanded, setExpanded] = useState(null);
  const now = Date.now();

  const agentData = useMemo(() => AGENTS.map(agent => {
    const agentLogs = logs.filter(l => l.agent_type === agent.key);
    const recent = agentLogs.filter(l => l.run_date && (now - new Date(l.run_date).getTime()) < TWENTY_FOUR_HOURS);
    const warnings  = recent.filter(l => l.status === 'warning').length;
    const criticals = recent.filter(l => l.status === 'critical').length;
    const lastRun   = agentLogs[0]?.run_date;
    const last10    = agentLogs.slice(0, 10);
    return { ...agent, warnings, criticals, lastRun, last10 };
  }), [logs]);

  return (
    <div>
      <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', color: 'rgba(139,92,246,0.65)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Agent Status</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '0.75rem' }}>
        {agentData.map(agent => (
          <div key={agent.key}>
            <div
              onClick={() => setExpanded(expanded === agent.key ? null : agent.key)}
              style={{ background: '#111020', border: `1px solid ${agent.criticals > 0 ? 'rgba(239,68,68,0.3)' : agent.warnings > 0 ? 'rgba(245,158,11,0.25)' : 'rgba(139,92,246,0.15)'}`, borderRadius: '0.75rem', padding: '1rem', cursor: 'pointer', userSelect: 'none', transition: 'border-color 0.15s' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.1rem' }}>{agent.emoji}</span>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'rgba(255,255,255,0.85)' }}>{agent.label}</span>
                </div>
                {expanded === agent.key ? <ChevronUp size={13} color="rgba(255,255,255,0.3)" /> : <ChevronDown size={13} color="rgba(255,255,255,0.3)" />}
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {agent.criticals > 0 && (
                  <span style={{ fontSize: '0.66rem', fontWeight: 700, color: '#ef4444', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 999, padding: '0.15rem 0.5rem' }}>
                    {agent.criticals} critical
                  </span>
                )}
                {agent.warnings > 0 && (
                  <span style={{ fontSize: '0.66rem', fontWeight: 700, color: '#f59e0b', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 999, padding: '0.15rem 0.5rem' }}>
                    {agent.warnings} warning
                  </span>
                )}
                {agent.criticals === 0 && agent.warnings === 0 && (
                  <span style={{ fontSize: '0.66rem', fontWeight: 600, color: '#10b981', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: 999, padding: '0.15rem 0.5rem' }}>
                    All clear
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.25)', marginTop: '0.5rem' }}>
                {agent.lastRun ? `Last run: ${new Date(agent.lastRun).toLocaleString()}` : 'No runs recorded'}
              </div>
            </div>

            <AnimatePresence>
              {expanded === agent.key && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{ background: '#0d0c1e', border: '1px solid rgba(139,92,246,0.12)', borderTop: 'none', borderRadius: '0 0 0.75rem 0.75rem', padding: '0.75rem' }}>
                    {agent.last10.length === 0 ? (
                      <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.28)', textAlign: 'center', padding: '0.6rem 0' }}>No log entries yet.</div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        {agent.last10.map(log => {
                          const sc = STATUS_COLORS[log.status] || '#8b5cf6';
                          return (
                            <div key={log.id} style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                                <span style={{ fontSize: '0.63rem', fontWeight: 700, color: sc, background: `${sc}18`, border: `1px solid ${sc}44`, borderRadius: 999, padding: '0.1rem 0.42rem' }}>{log.status}</span>
                                {log.auto_actioned && <span style={{ fontSize: '0.61rem', color: '#8b5cf6', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: 999, padding: '0.1rem 0.38rem' }}>auto-actioned</span>}
                                <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.22)', marginLeft: 'auto' }}>{log.run_date ? new Date(log.run_date).toLocaleString() : ''}</span>
                              </div>
                              <div style={{ fontSize: '0.71rem', color: 'rgba(255,255,255,0.68)', lineHeight: 1.5 }}>{log.message}</div>
                              {log.affected_item && <div style={{ fontSize: '0.64rem', color: 'rgba(255,255,255,0.3)' }}>→ {log.affected_item}</div>}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}