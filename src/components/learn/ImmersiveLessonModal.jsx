import { useState } from 'react';
import { motion } from 'framer-motion';
import WisdomLayer from './WisdomLayer';

const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';

const TAB_ICONS = ['🧠', '⚙️', '📊', '🎯'];
const TAB_LABELS = ['Problem / Concept', 'Mechanics', 'Analysis / Tool', 'Application / Rule'];
const INSIGHTS = [
  'Most people lose money not from bad picks, but from not having a framework.',
  'The framework works because it removes emotion from the equation.',
  "Your job isn't to predict — it's to position yourself correctly for what's already unfolding.",
  'One rule applied consistently beats ten strategies applied randomly.',
];

export default function ImmersiveLessonModal({ lesson, onClose }) {
  const [activeSection, setActiveSection] = useState(0);
  if (!lesson) return null;

  const sections = lesson.content || [];
  const totalSections = sections.length;

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      style={{ position: 'fixed', inset: 0, zIndex: 1000, background: '#0a0614', display: 'flex', flexDirection: 'column', fontFamily: ff, overflow: 'hidden' }}
    >
      {/* Subtle radial glow */}
      <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translate(-50%, -50%)', width: 600, height: 600, background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

      {/* Slide-up content */}
      <motion.div
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
      >
        {/* Top bar */}
        <div style={{ height: 52, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1rem', borderBottom: '1px solid rgba(139,92,246,0.15)', background: 'rgba(10,6,20,0.95)' }}>
          <button onClick={onClose}
            style={{ width: 40, height: 40, borderRadius: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            ←
          </button>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,255,255,0.5)' }}>Lesson {lesson.num} of 12</span>
          <button onClick={onClose}
            style={{ width: 40, height: 40, borderRadius: '0.5rem', background: lesson.status === 'complete' ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.05)', border: `1px solid ${lesson.status === 'complete' ? 'rgba(34,197,94,0.3)' : 'rgba(255,255,255,0.1)'}`, cursor: 'pointer', color: lesson.status === 'complete' ? '#22c55e' : 'rgba(255,255,255,0.5)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
            {lesson.status === 'complete' ? '✓' : 'Mark'}
          </button>
        </div>

        {/* Scrollable body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem 1rem 1rem' }}>
          {/* Hero */}
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{lesson.emoji || '📖'}</div>
            <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.12em', color: '#8b5cf6', textTransform: 'uppercase', marginBottom: '0.25rem' }}>{lesson.readTime || '8 min read'}</div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white', margin: '0 0 0.4rem', lineHeight: 1.15 }}>{lesson.title}</h1>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', fontStyle: 'italic', margin: 0 }}>{lesson.sub}</p>
            <div style={{ width: 60, height: 2, background: 'rgba(139,92,246,0.4)', margin: '1rem auto 0', borderRadius: 1 }} />
          </div>

          {/* Tab bar */}
          <div style={{ display: 'flex', gap: 0, overflowX: 'auto', marginBottom: '1.25rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 0 }} className="hide-scrollbar">
            {TAB_LABELS.map((label, i) => (
              <button key={i} onClick={() => setActiveSection(i)}
                style={{
                  flexShrink: 0, padding: '0.5rem 0.8rem', fontSize: '0.72rem',
                  fontWeight: activeSection === i ? 600 : 400,
                  color: activeSection === i ? 'white' : 'rgba(255,255,255,0.4)',
                  background: 'none', border: 'none', cursor: i < totalSections ? 'pointer' : 'not-allowed',
                  opacity: i < totalSections ? 1 : 0.3,
                  position: 'relative', whiteSpace: 'nowrap',
                }}
              >
                {label}
                {activeSection === i && (
                  <div style={{ position: 'absolute', bottom: 0, left: '10%', right: '10%', height: 2, background: '#8b5cf6', borderRadius: 2 }} />
                )}
              </button>
            ))}
          </div>

          {/* Content card */}
          {sections[activeSection] && (
            <motion.div key={activeSection} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}
              style={{ maxWidth: 680, margin: '0 auto', padding: '2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(139,92,246,0.12)', borderRadius: 16 }}>

              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#c4b5fd', margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', lineHeight: 1.3 }}>
                <span style={{ fontSize: '1.2rem' }}>{TAB_ICONS[Math.min(activeSection, 3)]}</span>
                {sections[activeSection].heading}
              </h2>

              <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.82)', lineHeight: 1.85, margin: '0 0 1.25rem', maxWidth: 600, whiteSpace: 'pre-line' }}>
                {sections[activeSection].body}
              </p>

              {/* Key Insight callout */}
              <div style={{ background: 'rgba(139,92,246,0.12)', borderLeft: '3px solid #8b5cf6', borderRadius: 8, padding: '1rem', marginTop: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.9rem', flexShrink: 0 }}>💡</span>
                  <div>
                    <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.08em', color: '#a78bfa', marginBottom: '0.2rem' }}>KEY INSIGHT</div>
                    <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'rgba(255,255,255,0.9)', margin: 0, lineHeight: 1.55 }}>
                      {INSIGHTS[Math.min(activeSection, 3)]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Wisdom Layer — shown on last section */}
              {activeSection === totalSections - 1 && (
                <WisdomLayer wisdomKey={`pro_${lesson.num}`} />
              )}
            </motion.div>
          )}
        </div>

        {/* Navigation footer */}
        <div style={{ flexShrink: 0, padding: '0.75rem 1rem', borderTop: '1px solid rgba(255,255,255,0.08)', background: 'rgba(10,6,20,0.95)' }}>
          <div style={{ height: 3, background: 'rgba(255,255,255,0.08)', borderRadius: 3, marginBottom: '0.75rem', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${((activeSection + 1) / Math.max(totalSections, 1)) * 100}%`, background: '#8b5cf6', borderRadius: 3, transition: 'width 0.3s ease' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button onClick={() => setActiveSection(prev => Math.max(0, prev - 1))} disabled={activeSection === 0}
              style={{ padding: '0.55rem 1.1rem', borderRadius: '0.6rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: activeSection === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.7)', cursor: activeSection === 0 ? 'not-allowed' : 'pointer', fontSize: '0.8rem', fontWeight: 600, minHeight: 44, minWidth: 100 }}>
              ← Previous
            </button>
            <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)' }}>{activeSection + 1} of {totalSections}</span>
            {activeSection === totalSections - 1 ? (
              <button onClick={onClose}
                style={{ padding: '0.55rem 1.1rem', borderRadius: '0.6rem', background: '#8b5cf6', border: 'none', color: 'white', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 700, minHeight: 44, minWidth: 100 }}>
                ✓ Mark Complete
              </button>
            ) : (
              <button onClick={() => setActiveSection(prev => Math.min(totalSections - 1, prev + 1))}
                style={{ padding: '0.55rem 1.1rem', borderRadius: '0.6rem', background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.3)', color: '#c4b5fd', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, minHeight: 44, minWidth: 100 }}>
                Next →
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}