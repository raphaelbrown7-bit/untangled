import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const STATUS_CFG = {
  all_clear:        { label: '✅ All Clear',        color: '#10b981', bg: 'rgba(16,185,129,0.1)'  },
  attention_needed: { label: '⚠️ Attention Needed', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)'  },
  critical:         { label: '🚨 Critical',          color: '#ef4444', bg: 'rgba(239,68,68,0.1)'   },
};

const AGENT_SECTIONS = [
  { key: 'content_integrity_summary',    label: '🔍 Content Integrity'    },
  { key: 'security_summary',             label: '🛡️ Security & Access'    },
  { key: 'data_quality_summary',         label: '📊 Data Quality'         },
  { key: 'customer_intelligence_summary',label: '🎯 Customer Intelligence' },
];

export default function ReportsArchive({ reports }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <div>
      <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', color: 'rgba(139,92,246,0.65)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Reports Archive</div>

      {reports.length === 0 ? (
        <div style={{ padding: '1.5rem', background: '#111020', border: '1px solid rgba(139,92,246,0.15)', borderRadius: '0.75rem', color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', textAlign: 'center' }}>
          No reports yet. First report will be generated at 9:00 AM.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {reports.map(report => {
            const sc = STATUS_CFG[report.overall_status] || STATUS_CFG.attention_needed;
            const isExpanded = expanded === report.id;
            return (
              <div key={report.id} style={{ background: '#111020', border: '1px solid rgba(139,92,246,0.15)', borderRadius: '0.75rem', overflow: 'hidden' }}>
                <div
                  onClick={() => setExpanded(isExpanded ? null : report.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', padding: '0.85rem 1rem', cursor: 'pointer', flexWrap: 'wrap' }}
                >
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', minWidth: '7.5rem' }}>
                    {report.date ? new Date(report.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                  </span>
                  <span style={{ fontSize: '0.66rem', fontWeight: 700, color: sc.color, background: sc.bg, border: `1px solid ${sc.color}44`, borderRadius: 999, padding: '0.18rem 0.55rem', whiteSpace: 'nowrap' }}>{sc.label}</span>
                  <div style={{ display: 'flex', gap: '0.85rem', fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', flexWrap: 'wrap' }}>
                    {report.users_count    != null && <span>👤 {report.users_count} users</span>}
                    {report.articles_count != null && <span>📄 {report.articles_count} articles</span>}
                    {report.broken_links_count != null && <span style={{ color: report.broken_links_count > 0 ? '#f59e0b' : 'rgba(255,255,255,0.35)' }}>🔗 {report.broken_links_count} broken</span>}
                    {report.emails_sent_count  != null && <span>✉️ {report.emails_sent_count} emails</span>}
                  </div>
                  <div style={{ marginLeft: 'auto', flexShrink: 0 }}>
                    {isExpanded ? <ChevronUp size={14} color="rgba(255,255,255,0.3)" /> : <ChevronDown size={14} color="rgba(255,255,255,0.3)" />}
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ padding: '0.75rem 1rem 1rem', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {AGENT_SECTIONS.filter(s => report[s.key]).map(s => (
                          <div key={s.key}>
                            <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'rgba(139,92,246,0.65)', marginBottom: '0.2rem' }}>{s.label}</div>
                            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.58)', lineHeight: 1.65 }}>{report[s.key]}</div>
                          </div>
                        ))}
                        {report.recommendations && (
                          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '0.7rem' }}>
                            <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#f59e0b', marginBottom: '0.2rem' }}>📋 Recommendations</div>
                            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.58)', lineHeight: 1.65 }}>{report.recommendations}</div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}