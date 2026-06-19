import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ff = 'Inter, ui-sans-serif, system-ui, sans-serif';

export default function Tracker() {
  return (
    <div style={{ minHeight: '100vh', background: '#0d0d1a', fontFamily: ff, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 16px', position: 'relative', overflow: 'hidden' }}>

      {/* Ambient glows */}
      <div style={{ position: 'fixed', top: '-15%', left: '-10%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(100,60,220,0.1) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'fixed', bottom: '-10%', right: '-8%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(80,40,200,0.07) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: 480,
          background: 'rgba(12,10,28,0.92)',
          border: '1px solid rgba(139,92,246,0.28)',
          borderRadius: '1.5rem',
          padding: '52px 36px 48px',
          textAlign: 'center',
          boxShadow: '0 0 80px rgba(124,58,237,0.18), 0 0 0 1px rgba(139,92,246,0.1)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Top glow */}
        <div style={{ position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)', width: 200, height: 120, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.22) 0%, transparent 70%)', pointerEvents: 'none' }} />

        {/* Icon */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.18, duration: 0.4, ease: 'easeOut' }}
          style={{ fontSize: 52, marginBottom: 20, lineHeight: 1, display: 'block' }}
        >
          📊
        </motion.div>

        {/* Coming Soon badge */}
        <div style={{ display: 'inline-block', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', color: '#f59e0b', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 999, padding: '0.25rem 0.85rem', marginBottom: '1rem' }}>
          Coming Soon
        </div>

        {/* Title */}
        <h1 style={{ margin: '0 0 14px', fontSize: 26, fontWeight: 900, color: 'white', lineHeight: 1.15, letterSpacing: '-0.01em' }}>
          Portfolio Tracker
        </h1>

        {/* Divider */}
        <div style={{ width: 48, height: 1, background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.5), transparent)', margin: '0 auto 20px' }} />

        {/* Body text */}
        <p style={{ margin: '0 0 12px', fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.75 }}>
          We're building wallet tracking, FIFO support, and portfolio analytics
          designed for long-term crypto investors.
        </p>
        <p style={{ margin: '0 0 32px', fontSize: 13, color: 'rgba(255,255,255,0.35)', lineHeight: 1.7, fontStyle: 'italic' }}>
          No noise. No shortcuts. Just clarity.
        </p>

        {/* Back button */}
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.65rem 1.5rem', borderRadius: '0.75rem', background: 'transparent', border: '1px solid rgba(139,92,246,0.35)', color: '#a78bfa', fontWeight: 600, fontSize: '0.88rem', textDecoration: 'none', transition: 'all 0.15s' }}>
          ← Back to Home
        </Link>

        {/* Decorative dots */}
        <div style={{ marginTop: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              animate={{ opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 2, delay: i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
              style={{ width: i === 1 ? 6 : 4, height: i === 1 ? 6 : 4, borderRadius: '50%', background: '#f59e0b' }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}