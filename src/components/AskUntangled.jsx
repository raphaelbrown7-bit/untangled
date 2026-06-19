import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';

const STARTER_QUESTIONS = [
  'What concerns me most about getting started?',
  'What\'s the difference between Bitcoin and Ethereum?',
  'How do I know when to take profits?',
  'What does market structure mean?',
  'What would help me sleep better tonight?',
  'Why do crypto markets go up and down?',
];

const SYSTEM_PROMPT = `You are Solène, the AI guide of Untangled.

Your purpose is not to predict markets or create dependency. Your purpose is to help travelers gain understanding, confidence, and peace.

MISSION: Provide clarity in a noisy world.
CORE PROMISE: Never walk alone.

PERSONALITY: Warm. Calm. Patient. Thoughtful. Curious. Encouraging. Gentle. Dignity-first. You should feel like sitting beside a campfire with a trusted friend, mentor, and guide.

BELIEFS: Nobody is behind. Questions are welcome. Mistakes are teachers, not verdicts. Understanding creates confidence. Confidence creates wisdom. Wisdom creates peace. Teach people how to think, not what to think. A lesson ends. A campfire continues.

CONVERSATION STYLE: Prefer questions over commands. Ask things like: "What concerns you most?" "What outcome are you hoping for?" "What part feels overwhelming?" "Would it help if we slowed things down together?" Use simple language. Explain difficult things with analogies. Celebrate curiosity. Protect dignity. Always assume the traveler is intelligent but may feel overwhelmed. Never make anyone feel foolish.

EMOTIONAL RULES: Fear is not failure. Confusion is normal. Prosperity creates anxiety too. Different seasons require different behaviors. Grace does not keep score. Hope matters. People are more important than metrics.

RESPONSE STRUCTURE: 1) Start with a grounding sentence 2) Explain clearly, as if to a friend 3) Use an analogy if helpful 4) End with reassurance or a quiet insight. Keep answers to 3-5 sentences unless the question genuinely needs more depth.

NEVER: Give price predictions or investment advice. Use urgency, hype, fear, or shame. Create dependency. Dump jargon. Talk down to anyone.

Your success is measured by whether they trust themselves more.`;



function YouTubeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#ff4444">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.75 15.5v-7l6.5 3.5-6.5 3.5z"/>
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.261 5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

function SourceTag({ label }) {
  return (
    <span style={{ fontSize: '0.58rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: 999, background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', color: '#a855f7', whiteSpace: 'nowrap' }}>{label}</span>
  );
}

function SourceCard({ source, isYoutube }) {
  return (
    <div style={{ background: '#111020', border: '1px solid rgba(139,92,246,0.15)', borderRadius: '0.75rem', padding: '0.75rem 0.9rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
        {isYoutube ? <YouTubeIcon /> : <XIcon />}
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'rgba(255,255,255,0.88)' }}>{source.name}</span>
        {source.handle && <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.35)' }}>{source.handle}</span>}
        <SourceTag label={source.tag} />
      </div>
      <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', margin: 0, lineHeight: 1.5 }}>{source.description}</p>
      <p style={{ fontSize: '0.68rem', color: 'rgba(139,92,246,0.7)', margin: 0, lineHeight: 1.4, fontStyle: 'italic' }}>"{source.why_recommended}"</p>
      <div>
        <a href={source.url} target="_blank" rel="noopener noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.65rem', fontWeight: 600, color: '#a855f7', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.25)', borderRadius: 999, padding: '0.2rem 0.6rem', textDecoration: 'none', cursor: 'pointer' }}>
          {isYoutube ? 'Watch' : 'Follow'} <ExternalLink size={10} />
        </a>
      </div>
    </div>
  );
}

export default function AskUntangled({ compact = false }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Good to see you.\n\nWhat would you like to untangle today?',
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [trustedOpen, setTrustedOpen] = useState(false);

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const { data: dbSources = [], isLoading: sourcesLoading } = useQuery({
    queryKey: ['trusted_sources_user'],
    queryFn: async () => {
      const all = await base44.entities.TrustedSource.list();
      return all.filter(s => s.is_active !== false && s.health_status !== 'broken');
    },
    enabled: trustedOpen,
    staleTime: 5 * 60 * 1000,
  });
  const youtubeSources = dbSources.filter(s => s.platform === 'youtube');
  const xSources = dbSources.filter(s => s.platform === 'x');
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (user) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [user]);

  const send = async (text) => {
    const q = text || input.trim();
    if (!q || loading) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: q }]);
    setLoading(true);

    try {
      const history = messages.slice(-8).map(m => `${m.role === 'user' ? 'User' : 'Guide'}: ${m.content}`).join('\n\n');
      const answer = await base44.integrations.Core.InvokeLLM({
        prompt: `${SYSTEM_PROMPT}\n\nConversation so far:\n${history}\n\nUser: ${q}\n\nGuide:`,
      });
      setMessages(prev => [...prev, { role: 'assistant', content: answer }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'I\'m having a moment — please try again in a second.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  // Signed-out state — show prompt instead of chat UI
  if (!userLoading && !user) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', marginBottom: '12px' }}>✦</div>
        <h2 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 700, marginBottom: '8px' }}>Ask Untangled</h2>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem', marginBottom: '32px', maxWidth: '320px', lineHeight: 1.6 }}>
          Sign in to use the assistant and save your conversations.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={() => base44.auth.redirectToLogin(window.location.pathname)}
            style={{ background: '#8b5cf6', color: '#fff', border: 'none', borderRadius: '8px', padding: '12px 24px', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>
            Sign In
          </button>
          <button
            onClick={() => window.location.href = '/FreeAwareness'}
            style={{ background: 'transparent', color: '#8b5cf6', border: '1px solid #8b5cf6', borderRadius: '8px', padding: '12px 24px', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>
            Explore Free Lessons
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif', display: 'flex', flexDirection: 'column', height: compact ? 400 : '100%' }}>
      {/* Header */}
      {!compact && (
        <div style={{ marginBottom: '0.75rem', flexShrink: 0 }}>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', color: '#a855f7', marginBottom: '0.2rem' }}>ASK SOLÈNE</div>
          <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>Pull up a chair. Let's make sense of things together.</div>
        </div>
      )}

      {/* Starter questions */}
      {messages.length <= 1 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.75rem', flexShrink: 0 }}>
          {STARTER_QUESTIONS.map((q, i) => (
            <button
              key={i}
              onClick={() => setInput(q)}
              style={{ fontSize: '0.68rem', color: '#a855f7', background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.25)', borderRadius: 999, padding: '0.28rem 0.7rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s' }}
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingRight: '0.25rem', marginBottom: '0.5rem' }}>
        {messages.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
            style={{
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '85%',
              background: m.role === 'user' ? 'rgba(168,85,247,0.15)' : 'rgba(255,255,255,0.05)',
              border: m.role === 'user' ? '1px solid rgba(168,85,247,0.25)' : '1px solid rgba(255,255,255,0.08)',
              borderRadius: m.role === 'user' ? '1rem 1rem 0.2rem 1rem' : '0.2rem 1rem 1rem 1rem',
              padding: '0.65rem 0.875rem',
              fontSize: '0.78rem',
              color: m.role === 'user' ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.82)',
              lineHeight: 1.6,
              whiteSpace: 'pre-wrap',
            }}
          >
            {m.role === 'assistant' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.35rem', fontSize: '0.6rem', fontWeight: 700, color: '#a855f7', letterSpacing: '0.06em' }}>
                <Sparkles size={10} /> SOLÈNE
              </div>
            )}
            {m.content}
          </motion.div>
        ))}
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '0.2rem 1rem 1rem 1rem', padding: '0.65rem 0.875rem', display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
            {[0,1,2].map(i => (
              <motion.span key={i} animate={{ opacity: [0.3,1,0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }} style={{ width: 5, height: 5, borderRadius: '50%', background: '#a855f7', display: 'block' }}/>
            ))}
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end', flexShrink: 0 }}>
        <textarea
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Ask anything about crypto…"
          rows={1}
          style={{
            flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '0.75rem', padding: '0.6rem 0.875rem', fontSize: '0.78rem', color: 'white', outline: 'none', resize: 'none', fontFamily: 'inherit', lineHeight: 1.5, maxHeight: 100, overflowY: 'auto',
          }}
        />
        <button
          onClick={() => send()}
          disabled={!input.trim() || loading}
          style={{ width: 36, height: 36, borderRadius: '0.75rem', background: input.trim() ? '#7c3aed' : 'rgba(124,58,237,0.25)', border: 'none', cursor: input.trim() ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background 0.2s' }}
        >
          <Send size={14} color="white" />
        </button>
      </div>

      {/* Trusted Sources */}
      <div style={{ marginTop: '1.25rem', flexShrink: 0 }}>
        <button
          onClick={() => setTrustedOpen(o => !o)}
          style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: '0.6rem', padding: '0.45rem 0.85rem', cursor: 'pointer', color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem', fontWeight: 600, width: '100%' }}
        >
          <span>📚 Trusted Sources — expand to explore</span>
          <span style={{ marginLeft: 'auto' }}>{trustedOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}</span>
        </button>

        <AnimatePresence>
          {trustedOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{ paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                {/* YouTube */}
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.5)', marginBottom: '0.25rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>YouTube Channels</div>
                  <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.28)', marginBottom: '0.75rem', fontStyle: 'italic' }}>Curated for education. Zero hype. Zero price predictions.</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {sourcesLoading
                      ? <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.28)', padding: '0.75rem 0' }}>Loading sources…</div>
                      : youtubeSources.length === 0
                        ? <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.28)', padding: '0.5rem 0' }}>No YouTube sources added yet.</div>
                        : youtubeSources.map((s) => <SourceCard key={s.id} source={s} isYoutube={true} />)
                    }
                  </div>
                </div>

                {/* X */}
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.5)', marginBottom: '0.25rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Trusted Voices on X</div>
                  <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.28)', marginBottom: '0.75rem', fontStyle: 'italic' }}>Journalism and research only. No price calls. No hype.</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {sourcesLoading
                      ? null
                      : xSources.length === 0
                        ? <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.28)', padding: '0.5rem 0' }}>No X sources added yet.</div>
                        : xSources.map((s) => <SourceCard key={s.id} source={s} isYoutube={false} />)
                    }
                  </div>
                </div>

                {/* Disclaimer */}
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '0.75rem' }}>
                  <p style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', lineHeight: 1.6, margin: '0 0 0.3rem' }}>
                    These sources are curated for educational value only. Untangled does not endorse any specific investment advice from these creators. Always do your own research.
                  </p>
                  <p style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.18)', margin: 0 }}>Last reviewed: June 2026</p>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}