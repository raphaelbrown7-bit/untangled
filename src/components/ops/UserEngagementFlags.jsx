import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';

const FLAG_TABS = [
  { key: 'all',               label: 'All' },
  { key: 'inactive',          label: 'Inactive' },
  { key: 'dropped_onboarding',label: 'Dropped Onboarding' },
  { key: 'near_upgrade',      label: 'Near Upgrade' },
  { key: 'high_engagement',   label: 'High Engagement' },
];

const FLAG_CFG = {
  inactive:           { color: '#ef4444', bg: 'rgba(239,68,68,0.1)'   },
  dropped_onboarding: { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)'  },
  near_upgrade:       { color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)'  },
  high_engagement:    { color: '#10b981', bg: 'rgba(16,185,129,0.1)'  },
};

export default function UserEngagementFlags({ flags }) {
  const [activeTab, setActiveTab] = useState('all');
  const queryClient = useQueryClient();

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.UserEngagementFlag.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['user_engagement_flags'] }),
  });

  const sendEmailMutation = useMutation({
    mutationFn: (flag) => base44.functions.invoke('sendReengagementEmail', {
      user_email: flag.user_email,
      flag_id: flag.id,
      is_near_upgrade: flag.flag_type === 'near_upgrade',
      lessons_completed: 0,
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user_engagement_flags'] });
      toast.success('Re-engagement email sent.');
    },
    onError: (err) => toast.error(err?.message || 'Failed to send email.'),
  });

  const filtered = activeTab === 'all' ? flags : flags.filter(f => f.flag_type === activeTab);

  return (
    <div>
      <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', color: 'rgba(139,92,246,0.65)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>User Engagement Flags</div>

      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
        {FLAG_TABS.map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            style={{
              fontSize: '0.7rem', fontWeight: 600, padding: '0.28rem 0.7rem', borderRadius: 999, cursor: 'pointer', border: '1px solid', transition: 'all 0.15s',
              color: activeTab === tab.key ? 'white' : 'rgba(255,255,255,0.4)',
              background: activeTab === tab.key ? 'rgba(139,92,246,0.2)' : 'transparent',
              borderColor: activeTab === tab.key ? 'rgba(139,92,246,0.5)' : 'rgba(255,255,255,0.1)',
            }}>
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div style={{ padding: '1.5rem', background: '#111020', border: '1px solid rgba(139,92,246,0.15)', borderRadius: '0.75rem', color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', textAlign: 'center' }}>
          No flagged users in this category.
        </div>
      ) : (
        <div style={{ overflowX: 'auto', background: '#111020', border: '1px solid rgba(139,92,246,0.15)', borderRadius: '0.75rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.77rem', minWidth: '700px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(139,92,246,0.15)' }}>
                {['User Email', 'Flag Type', 'Days Inactive', 'Tier', 'Re-engagement', 'Converted', 'Action'].map(h => (
                  <th key={h} style={{ padding: '0.65rem 0.85rem', textAlign: 'left', color: 'rgba(255,255,255,0.32)', fontWeight: 600, fontSize: '0.63rem', letterSpacing: '0.07em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((flag, i) => {
                const fc = FLAG_CFG[flag.flag_type] || FLAG_CFG.inactive;
                return (
                  <tr key={flag.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.018)' }}>
                    <td style={{ padding: '0.7rem 0.85rem', color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>{flag.user_email}</td>
                    <td style={{ padding: '0.7rem 0.85rem' }}>
                      <span style={{ fontSize: '0.66rem', fontWeight: 700, color: fc.color, background: fc.bg, border: `1px solid ${fc.color}44`, borderRadius: 999, padding: '0.18rem 0.5rem', whiteSpace: 'nowrap' }}>
                        {(flag.flag_type || '').replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td style={{ padding: '0.7rem 0.85rem', color: 'rgba(255,255,255,0.42)' }}>{flag.days_inactive ?? '—'}</td>
                    <td style={{ padding: '0.7rem 0.85rem', color: 'rgba(255,255,255,0.42)', textTransform: 'capitalize' }}>{flag.subscription_tier || '—'}</td>
                    <td style={{ padding: '0.7rem 0.85rem' }}>
                      <span style={{ color: flag.re_engagement_sent ? '#10b981' : 'rgba(255,255,255,0.3)', fontSize: '0.72rem', fontWeight: flag.re_engagement_sent ? 600 : 400 }}>
                        {flag.re_engagement_sent ? 'Sent ✓' : 'No'}
                      </span>
                    </td>
                    <td style={{ padding: '0.7rem 0.85rem' }}>
                      <span style={{ color: flag.converted_to_pro ? '#10b981' : 'rgba(255,255,255,0.3)', fontSize: '0.72rem', fontWeight: flag.converted_to_pro ? 600 : 400 }}>
                        {flag.converted_to_pro ? 'Yes ✓' : 'No'}
                      </span>
                    </td>
                    <td style={{ padding: '0.7rem 0.85rem' }}>
                      {!flag.re_engagement_sent && (
                        <button
                          onClick={() => sendEmailMutation.mutate(flag)}
                          disabled={sendEmailMutation.isPending}
                          style={{ fontSize: '0.65rem', fontWeight: 600, color: '#8b5cf6', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.35)', borderRadius: 999, padding: '0.22rem 0.6rem', cursor: 'pointer', whiteSpace: 'nowrap', opacity: sendEmailMutation.isPending ? 0.5 : 1 }}
                        >
                          {sendEmailMutation.isPending ? 'Sending…' : 'Send Now'}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}