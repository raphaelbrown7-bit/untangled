import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import StatusBanner from '@/components/ops/StatusBanner';
import AgentStatusCards from '@/components/ops/AgentStatusCards';
import TrustedSourcesHealth from '@/components/ops/TrustedSourcesHealth';
import UserEngagementFlags from '@/components/ops/UserEngagementFlags';
import ReportsArchive from '@/components/ops/ReportsArchive';

export default function OperationsCenter() {
  const [lastRefreshed] = useState(new Date());

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const isAdmin = user?.role === 'admin';

  const { data: reports = [] } = useQuery({
    queryKey: ['daily_ops_reports'],
    queryFn: () => base44.entities.DailyOperationsReport.list('-date', 20),
    enabled: isAdmin,
  });

  const { data: logs = [] } = useQuery({
    queryKey: ['system_health_logs'],
    queryFn: () => base44.entities.SystemHealthLog.list('-run_date', 200),
    enabled: isAdmin,
  });

  const { data: flags = [] } = useQuery({
    queryKey: ['user_engagement_flags'],
    queryFn: () => base44.entities.UserEngagementFlag.list('-created_date', 100),
    enabled: isAdmin,
  });

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  if (userLoading) {
    return (
      <div style={{ minHeight: '100vh', background: '#0d0d1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem' }}>Loading…</div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div style={{ minHeight: '100vh', background: '#0d0d1a', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
        <div style={{ fontSize: '2.5rem' }}>🔒</div>
        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.88rem' }}>Admin access only.</div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0d0d1a' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white', margin: 0, letterSpacing: '-0.01em' }}>
              Untangled Operations Center
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.82rem', margin: '0.35rem 0 0' }}>
              Your system runs itself. This is where you watch it.
            </p>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontSize: '0.74rem', color: 'rgba(255,255,255,0.32)' }}>{today}</div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(139,92,246,0.6)', marginTop: '0.2rem' }}>
              Last refreshed: {lastRefreshed.toLocaleTimeString()}
            </div>
          </div>
        </div>

        {/* Automation Schedule Reference */}
        <div style={{ marginBottom: '2rem', padding: '0.75rem 1rem', background: 'rgba(139,92,246,0.05)', border: '1px solid rgba(139,92,246,0.12)', borderRadius: '0.65rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem 2rem' }}>
          {[
            { time: '6:00 AM', label: 'Content Integrity' },
            { time: '6:15 AM', label: 'Security & Access' },
            { time: '7:00 AM', label: 'Customer Intelligence' },
            { time: '9:00 AM', label: 'Operations Report' },
            { time: '9:30 AM', label: 'Data Quality' },
          ].map(s => (
            <div key={s.time} style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.38)' }}>
              <span style={{ color: 'rgba(139,92,246,0.65)', fontWeight: 700 }}>{s.time}</span> — {s.label}
            </div>
          ))}
        </div>

        {/* Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
          <StatusBanner report={reports[0] || null} />
          <AgentStatusCards logs={logs} />
          <TrustedSourcesHealth />
          <UserEngagementFlags flags={flags} />
          <ReportsArchive reports={reports} />
        </div>
      </div>
    </div>
  );
}