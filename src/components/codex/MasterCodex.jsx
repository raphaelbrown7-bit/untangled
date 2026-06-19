import { BookOpen, MessageSquare, Shield } from 'lucide-react';

const CODEX_SECTIONS = [
  {
    title: 'Project Purpose',
    icon: BookOpen,
    content: 'Clarity In A Noisy World'
  },
  {
    title: 'Promise',
    icon: Shield,
    content: 'Never Walk Alone'
  },
  {
    title: 'Soul',
    icon: null,
    content: 'The Campfire',
    description: 'A campfire is not a classroom. It is not a lecture. It is a place where people gather, where stories are shared, where questions are asked not to be answered but to be understood. The fire does not tell you what to think — it just gives you enough light to see.'
  }
];

const SLOGANS = [
  'Teach people how to think, and they will continue learning long after the lesson ends.',
  'People may come for information, but they stay when they feel at home.',
  'A lesson ends. A campfire continues.'
];

const IDENTITY = [
  { label: 'Voice', value: 'Solène' },
  { label: 'Role', value: 'Guide & Companion' },
  { label: 'Tone', value: 'Warm, calm, patient, thoughtful' },
  { label: 'Approach', value: 'Dignity-first, curiosity-driven' }
];

export default function MasterCodex() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-light text-white mb-1">Master Codex</h2>
        <p className="text-sm" style={{ color: 'rgba(255,255,255,0.42)' }}>
          The living memory of Untangled — our purpose, promise, and identity.
        </p>
      </div>

      {/* Purpose / Promise / Soul */}
      <div className="grid gap-4 md:grid-cols-3">
        {CODEX_SECTIONS.map((section) => (
          <div
            key={section.title}
            className="rounded-2xl p-6"
            style={{
              background: 'rgba(12,12,28,0.88)',
              border: '1px solid rgba(140,90,255,0.18)',
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              {section.icon && <section.icon size={16} style={{ color: '#8C5AFF' }} />}
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(140,90,255,0.65)' }}>
                {section.title}
              </span>
            </div>
            <p className="text-white text-lg font-light">{section.content}</p>
            {section.description && (
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
                {section.description}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Identity Grid */}
      <div className="rounded-2xl p-6" style={{ background: 'rgba(12,12,28,0.88)', border: '1px solid rgba(140,90,255,0.18)' }}>
        <h3 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: 'rgba(140,90,255,0.65)' }}>
          Identity
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {IDENTITY.map((item) => (
            <div key={item.label}>
              <span className="block text-xs uppercase tracking-wide mb-1" style={{ color: 'rgba(255,255,255,0.3)' }}>
                {item.label}
              </span>
              <span className="text-white text-sm font-light">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Core Slogans */}
      <div className="rounded-2xl p-6" style={{ background: 'rgba(140,90,255,0.06)', border: '1px solid rgba(140,90,255,0.14)' }}>
        <h3 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: 'rgba(140,90,255,0.65)' }}>
          Core Slogans
        </h3>
        <div className="space-y-3">
          {SLOGANS.map((slogan, i) => (
            <div key={i} className="flex items-start gap-3">
              <span style={{ color: '#8C5AFF', fontSize: '0.7rem', marginTop: '0.2rem' }}>✦</span>
              <p className="text-white text-base font-light italic">"{slogan}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}