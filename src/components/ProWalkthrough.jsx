import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Sparkles, BookOpen, Compass, Zap as ZapIcon, Check } from 'lucide-react';

const STEPS = [
  {
    icon: Sparkles,
    title: 'Welcome to Untangled Pro',
    sub: "You've made a smart decision. Let's show you around.",
    illustration: () => (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 0' }}>
        <div style={{ width: 52, height: 52, borderRadius: '1rem', background: 'linear-gradient(135deg, #8b5cf6, #4c1d95)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(139,92,246,0.55), 0 0 80px rgba(139,92,246,0.25)' }}>
          <span style={{ fontSize: '1.4rem', color: 'white' }}>✦</span>
        </div>
      </div>
    ),
    btn: 'Begin Tour →',
  },
  {
    icon: BookOpen,
    title: 'Your Curriculum',
    sub: '12 structured lessons across 5 pillars. Each lesson takes 8–12 minutes and builds directly on the last. Start at Pillar 1 and work forward — the sequence matters.',
    illustration: () => (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem', padding: '1.5rem 0', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 2, background: 'rgba(139,92,246,0.2)', transform: 'translateY(-50%)' }} />
        {[0,1,2,3,4].map(i => (
          <div key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: i === 0 ? '#8b5cf6' : 'rgba(139,92,246,0.25)', border: i === 0 ? '2px solid #a78bfa' : '2px solid rgba(139,92,246,0.3)', boxShadow: i === 0 ? '0 0 16px rgba(139,92,246,0.6)' : 'none', zIndex: 1 }} />
        ))}
      </div>
    ),
    btn: 'Got it →',
  },
  {
    icon: Compass,
    title: 'Know Where We Are',
    sub: 'The home screen shows you the current market cycle phase — updated daily. Always check this before making any decision. It tells you whether to be aggressive, patient, or defensive.',
    illustration: () => (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem 0' }}>
        <svg width="120" height="50" viewBox="0 0 120 50">
          <path d="M5 40 Q30 5 60 25 Q90 45 115 15" fill="none" stroke="url(#waveGrad)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="60" cy="25" r="4" fill="#8b5cf6" filter="url(#dotGlow)" />
          <defs>
            <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#4c1d95" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#c4b5fd" />
            </linearGradient>
            <filter id="dotGlow"><feGaussianBlur stdDeviation="2"/></filter>
          </defs>
        </svg>
      </div>
    ),
    btn: 'Got it →',
  },
  {
    icon: ZapIcon,
    title: 'Your Decision Framework',
    sub: "The Act page is where you log your thinking before making a move. Write your thesis, set your plan, record your reasoning. It makes you a better thinker and investor.",
    illustration: () => (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem 0', gap: '0.6rem' }}>
        {[0,1,2].map(i => (
          <div key={i} style={{ width: 28, height: 36, borderRadius: '0.4rem', background: i === 1 ? 'rgba(139,92,246,0.25)' : 'rgba(255,255,255,0.06)', border: i === 1 ? '1px solid rgba(139,92,246,0.4)' : '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'flex-start', padding: '0.4rem' }}>
            <div style={{ width: '100%', height: 2, borderRadius: 1, background: i === 1 ? '#8b5cf6' : 'rgba(255,255,255,0.1)', marginBottom: '0.25rem' }} />
          </div>
        ))}
      </div>
    ),
    btn: 'Got it →',
  },
  {
    icon: Check,
    title: "You're all set",
    sub: 'Come back daily. The market never stops — and neither does Untangled.',
    illustration: () => (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 0' }}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(139,92,246,0.15)', border: '2px solid rgba(139,92,246,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Check size={32} color="#8b5cf6" strokeWidth={3} />
        </div>
      </div>
    ),
    btns: [
      { label: 'Go to Dashboard →', solid: true, action: 'dashboard' },
      { label: 'Start First Lesson →', solid: false, action: 'learn' },
    ],
  },
];

export default function ProWalkthrough({ onComplete }) {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const current = STEPS[step];

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      localStorage.setItem('untangled_pro_onboarding_seen', 'true');
      onComplete();
    }
  };

  const handleAction = (action) => {
    localStorage.setItem('untangled_pro_onboarding_seen', 'true');
    if (action === 'dashboard') {
      navigate(createPageUrl('ProDashboard'));
    } else if (action === 'learn') {
      navigate(createPageUrl('ProDashboard') + '#learn');
    }
    onComplete();
  };

  const handleDismiss = () => {
    localStorage.setItem('untangled_pro_onboarding_seen', 'true');
    onComplete();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 300,
        background: 'rgba(2,2,10,0.92)',
        backdropFilter: 'blur(24px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1rem',
      }}
    >
      {/* Ambient glow */}
      <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%, -50%)', width: 400, height: 400, background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <motion.div
        key={step}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        style={{
          width: '100%', maxWidth: 420,
          background: 'rgba(12,10,30,0.9)',
          border: '1px solid rgba(139,92,246,0.2)',
          borderRadius: '1.5rem',
          padding: '2rem 1.75rem 1.75rem',
          position: 'relative',
          boxShadow: '0 0 60px rgba(139,92,246,0.15)',
        }}
      >
        {/* Dismiss */}
        <button
          onClick={handleDismiss}
          style={{
            position: 'absolute', top: 16, right: 16,
            width: 32, height: 32, borderRadius: '0.5rem',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
            cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          ✕
        </button>

        {/* Step dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {STEPS.map((_, i) => (
            <div
              key={i}
              style={{
                width: 8, height: 8, borderRadius: '50%',
                background: i === step ? '#8b5cf6' : 'rgba(139,92,246,0.2)',
                boxShadow: i === step ? '0 0 8px rgba(139,92,246,0.5)' : 'none',
                transition: 'all 0.25s',
              }}
            />
          ))}
        </div>

        {/* Icon */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.5rem' }}>
          <current.icon size={24} color="#a78bfa" strokeWidth={1.5} />
        </div>

        {/* Illustration */}
        <current.illustration />

        {/* Title */}
        <h2 style={{
          fontSize: '1.2rem', fontWeight: 800, color: 'white',
          textAlign: 'center', margin: '0 0 0.6rem', lineHeight: 1.25,
        }}>
          {current.title}
        </h2>

        {/* Subtext */}
        <p style={{
          fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)',
          textAlign: 'center', lineHeight: 1.7, margin: '0 0 1.5rem',
        }}>
          {current.sub}
        </p>

        {/* Buttons */}
        {current.btn && (
          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={handleNext}
            style={{
              width: '100%', padding: '0.85rem', borderRadius: '0.75rem',
              background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
              border: 'none', cursor: 'pointer', fontSize: '0.9rem',
              fontWeight: 700, color: 'white', height: 52,
              boxShadow: '0 0 24px rgba(139,92,246,0.35)',
            }}
          >
            {current.btn}
          </motion.button>
        )}
        {current.btns && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {current.btns.map((btn, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={() => handleAction(btn.action)}
                style={{
                  width: '100%', padding: '0.85rem', borderRadius: '0.75rem',
                  background: btn.solid
                    ? 'linear-gradient(135deg, #8b5cf6, #6d28d9)'
                    : 'transparent',
                  border: btn.solid
                    ? 'none'
                    : '1px solid rgba(139,92,246,0.4)',
                  cursor: 'pointer', fontSize: '0.9rem',
                  fontWeight: 700, color: btn.solid ? 'white' : '#a78bfa', height: 52,
                  boxShadow: btn.solid ? '0 0 24px rgba(139,92,246,0.35)' : 'none',
                }}
              >
                {btn.label}
              </motion.button>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}