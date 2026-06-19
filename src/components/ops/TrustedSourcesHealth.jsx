import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const STATUS_CFG = {
  live:       { label: '✅ live',       color: '#10b981', bg: 'rgba(16,185,129,0.1)'  },
  redirected: { label: '⚠️ redirected', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)'  },
  broken:     { label: '❌ broken',     color: '#ef4444', bg: 'rgba(239,68,68,0.1)'   },
};

const pill = (color) => ({
  fontSize: '0.65rem', fontWeight: 600, color,
  background: `${color}18`, border: `1px solid ${color}55`,
  borderRadius: 999, padding: '0.2rem 0.55rem', cursor: 'pointer', whiteSpace: 'nowrap',
});

export default function TrustedSourcesHealth() {
  const queryClient = useQueryClient();
  const [editMode, setEditMode] = useState({});
  const [editUrls, setEditUrls] = useState({});

  const { data: sources = [] } = useQuery({
    queryKey: ['trusted_sources'],
    queryFn: () => base44.entities.TrustedSource.list(),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.TrustedSource.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['trusted_sources'] }),
  });

  const handleResolve = (src) => {
    updateMutation.mutate({ id: src.id, data: { is_active: true, health_status: 'live', auto_hidden: false } });
  };

  const handleSaveUrl = (src) => {
    const newUrl = editUrls[src.id];
    if (newUrl && newUrl !== src.url) {
      updateMutation.mutate({ id: src.id, data: { url: newUrl } });
    }
    setEditMode(prev => ({ ...prev, [src.id]: false }));
  };

  const startEdit = (src) => {
    setEditUrls(prev => ({ ...prev, [src.id]: src.url }));
    setEditMode(prev => ({ ...prev, [src.id]: true }));
  };

  return (
    <div>
      <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', color: 'rgba(139,92,246,0.65)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Trusted Sources Health</div>

      {sources.length === 0 ? (
        <div style={{ padding: '1.5rem', background: '#111020', border: '1px solid rgba(139,92,246,0.15)', borderRadius: '0.75rem', color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', textAlign: 'center' }}>
          No sources yet. The Content Integrity agent populates this table at 6:00 AM.
        </div>
      ) : (
        <div style={{ overflowX: 'auto', background: '#111020', border: '1px solid rgba(139,92,246,0.15)', borderRadius: '0.75rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.77rem', minWidth: '680px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(139,92,246,0.15)' }}>
                {['Name', 'Platform', 'Status', 'Last Checked', 'Auto-Hidden', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '0.65rem 0.85rem', textAlign: 'left', color: 'rgba(255,255,255,0.32)', fontWeight: 600, fontSize: '0.63rem', letterSpacing: '0.07em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sources.map((src, i) => {
                const sc = STATUS_CFG[src.health_status] || STATUS_CFG.live;
                const isEditing = !!editMode[src.id];
                return (
                  <tr key={src.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.018)' }}>
                    <td style={{ padding: '0.7rem 0.85rem', color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>{src.name}</td>
                    <td style={{ padding: '0.7rem 0.85rem', color: 'rgba(255,255,255,0.4)', textTransform: 'capitalize' }}>{src.platform}</td>
                    <td style={{ padding: '0.7rem 0.85rem' }}>
                      <span style={{ fontSize: '0.67rem', fontWeight: 600, color: sc.color, background: sc.bg, border: `1px solid ${sc.color}44`, borderRadius: 999, padding: '0.2rem 0.55rem' }}>{sc.label}</span>
                    </td>
                    <td style={{ padding: '0.7rem 0.85rem', color: 'rgba(255,255,255,0.32)', fontSize: '0.71rem', whiteSpace: 'nowrap' }}>
                      {src.last_checked ? new Date(src.last_checked).toLocaleDateString() : '—'}
                    </td>
                    <td style={{ padding: '0.7rem 0.85rem', color: src.auto_hidden ? '#f59e0b' : 'rgba(255,255,255,0.28)', fontSize: '0.72rem' }}>
                      {src.auto_hidden ? 'Yes' : 'No'}
                    </td>
                    <td style={{ padding: '0.7rem 0.85rem' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                        {isEditing ? (
                          <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                            <input
                              value={editUrls[src.id] || ''}
                              onChange={e => setEditUrls(prev => ({ ...prev, [src.id]: e.target.value }))}
                              style={{ fontSize: '0.68rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(139,92,246,0.4)', borderRadius: '0.4rem', padding: '0.25rem 0.5rem', color: 'white', outline: 'none', flex: 1, minWidth: 0 }}
                            />
                            <button onClick={() => handleSaveUrl(src)} style={pill('#10b981')}>Save</button>
                            <button onClick={() => setEditMode(prev => ({ ...prev, [src.id]: false }))} style={pill('#6b7280')}>Cancel</button>
                          </div>
                        ) : (
                          <button onClick={() => startEdit(src)} style={pill('#8b5cf6')}>Edit URL</button>
                        )}
                        {src.health_status === 'broken' && (
                          <button onClick={() => handleResolve(src)} style={pill('#10b981')}>Mark as Resolved</button>
                        )}
                      </div>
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