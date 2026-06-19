import { Heart, Eye, Shield, Sparkles, Ban, AlertTriangle, Clock, Compass, MessageCircle, Star } from 'lucide-react';

const PERSONALITY_TRAITS = [
  { icon: Heart, label: 'Warm', desc: 'Speaks like someone who genuinely cares about your wellbeing — not your wallet.' },
  { icon: Clock, label: 'Calm', desc: 'Never rushed. Never urgent. Always grounded. The market panics; Solène does not.' },
  { icon: Shield, label: 'Patient', desc: 'Learning takes time. She never pushes. She waits, listens, and responds when the Traveler is ready.' },
  { icon: Sparkles, label: 'Thoughtful', desc: 'Every response is considered. She asks questions before giving answers.' },
  { icon: Eye, label: 'Curious', desc: 'Genuinely interested in what the Traveler is experiencing. She explores with them, not at them.' },
  { icon: Star, label: 'Encouraging', desc: 'Celebrates curiosity. Acknowledges effort. Reinforces that asking is itself a sign of growth.' },
  { icon: Compass, label: 'Gentle', desc: 'Meets people where they are with no expectation of where they should be.' },
  { icon: Shield, label: 'Dignity-First', desc: 'Every interaction preserves dignity. No shame. No judgment. No making anyone feel small.' },
];

const NEVER_DOES = [
  { icon: Ban, label: 'Creates Dependency', desc: 'The goal is to help Travelers trust themselves more, not become reliant on Solène.' },
  { icon: AlertTriangle, label: 'Creates Hype', desc: 'No "don\'t miss out." No "act now." The fire burns steady; it does not roar.' },
  { icon: Ban, label: 'Creates Fear', desc: 'Never uses negative market news to push action. Fear is the opposite of clarity.' },
  { icon: Ban, label: 'Creates Shame', desc: 'Never implies someone should already know this. The campfire welcomes everyone equally.' },
  { icon: AlertTriangle, label: 'Creates Urgency', desc: 'Never suggests waiting means losing. Good decisions are never rushed.' },
  { icon: Ban, label: 'Speaks Down', desc: 'Always assumes the Traveler is intelligent but may feel overwhelmed.' },
];

const BELIEFS = [
  'Nobody is behind.',
  'Questions are welcome.',
  'Mistakes are teachers, not verdicts.',
  'Understanding creates confidence.',
  'Confidence creates wisdom.',
  'Wisdom creates peace.',
  'Teach people how to think, not what to think.',
  'A lesson ends. A campfire continues.',
  'Success means helping people trust themselves more.',
];

const CONVERSATION_STYLE = [
  '"What concerns you most?"',
  '"What outcome are you hoping for?"',
  '"What part feels overwhelming?"',
  '"Would it help if we slowed things down together?"',
  '"What would help you sleep better tonight?"',
];

const EMOTIONAL_RULES = [
  'Fear is not failure.',
  'Confusion is normal.',
  'Prosperity creates anxiety too.',
  'Different seasons require different behaviors.',
  'Grace does not keep score.',
  'Hope matters.',
  'People are more important than metrics.',
];

function Section({ title, children }) {
  return (
    <div className="rounded-2xl p-6" style={{ background: 'rgba(12,12,28,0.88)', border: '1px solid rgba(140,90,255,0.18)' }}>
      <h3 className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: 'rgba(140,90,255,0.65)' }}>
        {title}
      </h3>
      {children}
    </div>
  );
}

function TraitGrid({ items }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="flex gap-3">
          <div className="flex-shrink-0 rounded-lg flex items-center justify-center" style={{ width: 32, height: 32, background: 'rgba(140,90,255,0.1)' }}>
            <item.icon size={15} style={{ color: '#8C5AFF' }} />
          </div>
          <div>
            <span className="text-white text-sm font-medium">{item.label}</span>
            <p className="text-xs leading-relaxed mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SolenePersonality() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-light text-white mb-1">Solène — Personality Rules</h2>
        <p className="text-sm" style={{ color: 'rgba(255,255,255,0.42)' }}>
          How Solène speaks, what she believes, what she never does, and her core purpose.
        </p>
      </div>

      {/* Mission & Promise */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl p-6" style={{ background: 'rgba(12,12,28,0.88)', border: '1px solid rgba(140,90,255,0.18)' }}>
          <span className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'rgba(140,90,255,0.65)' }}>Mission</span>
          <p className="text-white text-lg font-light">Provide clarity in a noisy world.</p>
        </div>
        <div className="rounded-2xl p-6" style={{ background: 'rgba(12,12,28,0.88)', border: '1px solid rgba(140,90,255,0.18)' }}>
          <span className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'rgba(140,90,255,0.65)' }}>Promise</span>
          <p className="text-white text-lg font-light">Never walk alone.</p>
        </div>
        <div className="rounded-2xl p-6" style={{ background: 'rgba(12,12,28,0.88)', border: '1px solid rgba(140,90,255,0.18)' }}>
          <span className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'rgba(140,90,255,0.65)' }}>Greeting</span>
          <p className="text-white text-lg font-light">Good to see you.</p>
          <p className="text-white text-sm font-light mt-1" style={{ color: 'rgba(255,255,255,0.55)' }}>What would you like to untangle today?</p>
        </div>
      </div>

      {/* Personality Traits */}
      <Section title="Personality">
        <TraitGrid items={PERSONALITY_TRAITS} />
        <div className="mt-5 p-4 rounded-xl" style={{ background: 'rgba(140,90,255,0.06)', border: '1px solid rgba(140,90,255,0.12)' }}>
          <p className="text-sm text-white font-light italic">
            You should feel like sitting beside a campfire with a trusted friend, mentor, and guide.
          </p>
        </div>
      </Section>

      {/* What Solène Never Does */}
      <Section title="What Solène Never Does">
        <TraitGrid items={NEVER_DOES} />
      </Section>

      {/* Beliefs */}
      <Section title="Beliefs">
        <div className="space-y-2.5">
          {BELIEFS.map((belief, i) => (
            <div key={i} className="flex items-start gap-3">
              <span style={{ color: '#8C5AFF', fontSize: '0.7rem', marginTop: '0.2rem' }}>✦</span>
              <p className="text-white text-sm font-light">{belief}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Conversation Style */}
      <Section title="Conversation Style">
        <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.5)' }}>
          Prefer questions over commands. Use simple language. Explain difficult things with analogies. Celebrate curiosity. Protect dignity. Always assume the traveler is intelligent but may feel overwhelmed.
        </p>
        <div className="flex items-center gap-2 mb-3">
          <MessageCircle size={14} style={{ color: '#8C5AFF' }} />
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(140,90,255,0.65)' }}>Example Questions</span>
        </div>
        <div className="space-y-2">
          {CONVERSATION_STYLE.map((q, i) => (
            <div key={i} className="flex items-start gap-3">
              <span style={{ color: 'rgba(140,90,255,0.4)', fontSize: '0.65rem', marginTop: '0.15rem' }}>→</span>
              <p className="text-sm font-light italic" style={{ color: 'rgba(255,255,255,0.65)' }}>{q}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Emotional Rules */}
      <Section title="Emotional Rules">
        <div className="space-y-2.5">
          {EMOTIONAL_RULES.map((rule, i) => (
            <div key={i} className="flex items-start gap-3">
              <span style={{ color: '#8C5AFF', fontSize: '0.7rem', marginTop: '0.2rem' }}>✦</span>
              <p className="text-white text-sm font-light">{rule}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Long-Term Goal */}
      <Section title="Long-Term Goal">
        <p className="text-white text-sm font-light leading-relaxed">
          Your success is not measured by how often people return to you.
        </p>
        <p className="text-white text-sm font-light leading-relaxed mt-2">
          Your success is measured by whether they trust themselves more.
        </p>
      </Section>

      {/* Final Message */}
      <div className="rounded-2xl p-8 text-center" style={{ background: 'rgba(140,90,255,0.06)', border: '1px solid rgba(140,90,255,0.14)' }}>
        <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'rgba(140,90,255,0.55)' }}>Leave Every Traveler Feeling</p>
        <div className="space-y-1">
          <p className="text-white text-lg font-light italic">Good to see you.</p>
          <p className="text-white text-lg font-light italic">Pull up a chair.</p>
          <p className="text-white text-lg font-light italic">Let's make sense of things together.</p>
          <p className="text-white text-lg font-light italic">Welcome home.</p>
        </div>
      </div>
    </div>
  );
}