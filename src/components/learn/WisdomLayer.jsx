import WISDOM from './wisdomData';

export default function WisdomLayer({ wisdomKey }) {
  const w = WISDOM[wisdomKey];
  if (!w) return null;

  return (
    <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Divider */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ flex: 1, height: 1, background: 'rgba(139,92,246,0.18)' }} />
        <span style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.14em', color: 'rgba(139,92,246,0.55)', textTransform: 'uppercase' }}>
          ✦ Reflect
        </span>
        <div style={{ flex: 1, height: 1, background: 'rgba(139,92,246,0.18)' }} />
      </div>

      {/* Why This Matters */}
      <div style={{ background: 'rgba(139,92,246,0.08)', borderLeft: '3px solid rgba(139,92,246,0.4)', borderRadius: 8, padding: '0.85rem 1rem' }}>
        <div style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.1em', color: '#a78bfa', marginBottom: '0.3rem', textTransform: 'uppercase' }}>
          Why This Matters
        </div>
        <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.82)', lineHeight: 1.7, margin: 0 }}>
          {w.why_matters}
        </p>
      </div>

      {/* Common Mistakes */}
      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '0.85rem 1rem' }}>
        <div style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.1em', color: '#f59e0b', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
          Common Mistakes
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {w.common_mistakes.map((mistake, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              <span style={{ color: '#f59e0b', fontSize: '0.7rem', marginTop: '0.15rem', flexShrink: 0 }}>⚠</span>
              <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, margin: 0 }}>
                {mistake}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Reflection Question */}
      <div style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.15)', borderRadius: 10, padding: '0.85rem 1rem', textAlign: 'center' }}>
        <div style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.1em', color: '#c4b5fd', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
          Reflection
        </div>
        <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, margin: 0, fontStyle: 'italic' }}>
          "{w.reflection}"
        </p>
      </div>

      {/* Key Takeaway */}
      <div style={{ background: 'rgba(16,185,129,0.08)', borderLeft: '3px solid rgba(16,185,129,0.4)', borderRadius: 8, padding: '0.85rem 1rem' }}>
        <div style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.1em', color: '#34d399', marginBottom: '0.3rem', textTransform: 'uppercase' }}>
          Key Takeaway
        </div>
        <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.88)', lineHeight: 1.7, margin: 0, fontWeight: 500 }}>
          {w.key_takeaway}
        </p>
      </div>

      {/* Hopeful Closing */}
      <div style={{ textAlign: 'center', padding: '0.75rem 1rem 0.25rem' }}>
        <p style={{ fontSize: '0.85rem', color: 'rgba(196,181,253,0.75)', lineHeight: 1.7, margin: 0, fontStyle: 'italic' }}>
          {w.hopeful_closing}
        </p>
      </div>
    </div>
  );
}