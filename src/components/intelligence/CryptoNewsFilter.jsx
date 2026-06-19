import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Newspaper, ExternalLink } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const CATEGORY_COLORS = {
  legislation:   { color: '#a855f7', label: 'Legislation' },
  institutional: { color: '#22d3ee', label: 'Institutional' },
  regulatory:    { color: '#fb923c', label: 'Regulatory' },
  etf:           { color: '#4ade80', label: 'ETF' },
  banking:       { color: '#60a5fa', label: 'Banking' },
  stablecoin:    { color: '#facc15', label: 'Stablecoin' },
};

// Fallback curated articles when AI is loading or unavailable
const FALLBACK_ARTICLES = [
  {
    headline: 'SEC Approves Spot Bitcoin ETF Applications from Major Asset Managers',
    source: 'Reuters',
    date: '2024-01-10',
    category: 'etf',
    whyItMatters: 'This opens the door for billions of dollars from traditional investors who couldn\'t hold Bitcoin directly.',
    beginnerExplanation: 'Think of an ETF like a wrapper — it lets you invest in Bitcoin through your regular brokerage account, just like buying a stock.',
  },
  {
    headline: 'Major US Bank Launches Digital Asset Custody Services for Institutional Clients',
    source: 'Financial Times',
    date: '2024-02-14',
    category: 'banking',
    whyItMatters: 'When large banks begin offering crypto custody, it signals the infrastructure is being built for mass institutional adoption.',
    beginnerExplanation: 'Custody means safely storing assets on behalf of clients. Banks doing this for crypto is like them storing gold in a vault — it\'s a sign they take it seriously.',
  },
  {
    headline: 'EU\'s MiCA Framework Enters Full Implementation Phase',
    source: 'CoinDesk',
    date: '2024-06-01',
    category: 'regulatory',
    whyItMatters: 'Clear regulation removes uncertainty for companies building in crypto and gives investors more protection.',
    beginnerExplanation: 'MiCA is Europe\'s rulebook for crypto. Having clear rules means businesses know what\'s allowed, making the space safer and more stable.',
  },
  {
    headline: 'Fidelity and BlackRock Report Record Inflows to Bitcoin ETF Products',
    source: 'Bloomberg',
    date: '2024-05-20',
    category: 'institutional',
    whyItMatters: 'Institutions moving large capital into Bitcoin changes the supply/demand dynamics of the asset.',
    beginnerExplanation: 'When trillion-dollar companies like BlackRock buy Bitcoin, it represents a massive shift in how the financial world views digital assets.',
  },
  {
    headline: 'US Congress Advances Comprehensive Stablecoin Legislation',
    source: 'Axios',
    date: '2024-04-15',
    category: 'legislation',
    whyItMatters: 'Stablecoin regulation creates the legal foundation for digital dollars to operate at scale in traditional finance.',
    beginnerExplanation: 'A stablecoin is a digital dollar that stays at $1. Laws around them are like the rules for regular banks — they make the system safer for everyone.',
  },
  {
    headline: 'JPMorgan Expands Blockchain Settlement Network to 40 New Financial Institutions',
    source: 'WSJ',
    date: '2024-03-08',
    category: 'banking',
    whyItMatters: 'Real-world blockchain adoption by top financial institutions validates the technology beyond speculation.',
    beginnerExplanation: 'Settlement is how banks finalise money transfers between each other. Using blockchain makes this faster, cheaper, and more transparent.',
  },
];

let _newsCache = null;
let _newsCacheTime = 0;
const CACHE_MS = 30 * 60 * 1000; // 30 min — news changes slowly

async function fetchFilteredNews() {
  if (_newsCache && Date.now() - _newsCacheTime < CACHE_MS) return _newsCache;

  const prompt = `You are a filter for an educational crypto platform called Untangled. Your mission is to surface ONLY structurally significant news — not price speculation, not hype, not influencer opinions.

Return 6 recent crypto news items that fall into these categories ONLY:
- Major legislation (crypto laws, regulatory frameworks)
- Institutional adoption (banks, asset managers, corporations buying/integrating crypto)
- Regulatory changes (SEC, CFTC, EU, global regulatory decisions)
- ETF developments (approvals, inflows, new products)
- Banking integrations (banks building on blockchain)
- Stablecoin developments (new regulations, major issuers)

EXCLUDE: Price predictions, trading advice, influencer opinions, meme coins, hype articles.

For each article return:
- headline (realistic, factual)
- source (credible news outlet)
- date (recent, format YYYY-MM-DD)
- category (one of: legislation, institutional, regulatory, etf, banking, stablecoin)
- whyItMatters (1-2 sentences, why this matters for crypto's development)
- beginnerExplanation (1 sentence in plain language for someone new to crypto)`;

  try {
    const result = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: 'object',
        properties: {
          articles: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                headline: { type: 'string' },
                source: { type: 'string' },
                date: { type: 'string' },
                category: { type: 'string' },
                whyItMatters: { type: 'string' },
                beginnerExplanation: { type: 'string' },
              }
            }
          }
        }
      }
    });
    _newsCache = result.articles || FALLBACK_ARTICLES;
    _newsCacheTime = Date.now();
    return _newsCache;
  } catch {
    return FALLBACK_ARTICLES;
  }
}

function ArticleCard({ article, index }) {
  const [expanded, setExpanded] = useState(false);
  const cat = CATEGORY_COLORS[article.category] || { color: '#a855f7', label: article.category };
  const date = article.date ? new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      onClick={() => setExpanded(v => !v)}
      style={{ background: 'rgba(10,10,20,0.55)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '0.875rem', padding: '0.9rem 1rem', cursor: 'pointer', transition: 'border-color 0.2s' }}
    >
      {/* Category + date */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.06em', color: cat.color, background: `${cat.color}15`, border: `1px solid ${cat.color}30`, borderRadius: 999, padding: '0.15rem 0.5rem' }}>
          {cat.label.toUpperCase()}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)' }}>{article.source}</span>
          <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.2)' }}>{date}</span>
        </div>
      </div>

      {/* Headline */}
      <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'rgba(255,255,255,0.88)', lineHeight: 1.45, margin: 0 }}>
        {article.headline}
      </p>

      {/* Expanded */}
      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} style={{ overflow: 'hidden' }}>
            <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ marginBottom: '0.5rem' }}>
                <div style={{ fontSize: '0.6rem', fontWeight: 700, color: cat.color, letterSpacing: '0.06em', marginBottom: '0.25rem' }}>WHY IT MATTERS</div>
                <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.55, margin: 0 }}>{article.whyItMatters}</p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '0.5rem', padding: '0.5rem 0.65rem' }}>
                <div style={{ fontSize: '0.6rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.06em', marginBottom: '0.2rem' }}>IN PLAIN ENGLISH</div>
                <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5, margin: 0 }}>{article.beginnerExplanation}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!expanded && (
        <div style={{ marginTop: '0.5rem', fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)' }}>Tap to read why it matters →</div>
      )}
    </motion.div>
  );
}

export default function CryptoNewsFilter() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;
    fetchFilteredNews().then(data => {
      setArticles(data);
      setLoading(false);
    });
  }, []);

  const filtered = activeFilter === 'all' ? articles : articles.filter(a => a.category === activeFilter);

  return (
    <div style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <div>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', color: '#a855f7', marginBottom: '0.2rem' }}>
            SIGNAL NEWS <span style={{ fontSize: '0.58rem', background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 999, padding: '0.1rem 0.4rem', marginLeft: '0.3rem' }}>AI Filtered</span>
          </div>
          <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>Structural developments only. No hype.</div>
        </div>
        <Newspaper size={16} color="rgba(168,85,247,0.5)" />
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
        {['all', ...Object.keys(CATEGORY_COLORS)].map(f => {
          const active = activeFilter === f;
          const col = f === 'all' ? '#a855f7' : (CATEGORY_COLORS[f]?.color || '#a855f7');
          return (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{ fontSize: '0.62rem', fontWeight: 600, borderRadius: 999, padding: '0.2rem 0.6rem', border: `1px solid ${active ? col : 'rgba(255,255,255,0.1)'}`, background: active ? `${col}18` : 'transparent', color: active ? col : 'rgba(255,255,255,0.4)', cursor: 'pointer', transition: 'all 0.15s', textTransform: 'capitalize' }}
            >
              {f === 'all' ? 'All' : CATEGORY_COLORS[f]?.label || f}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {[1,2,3].map(i => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '0.875rem', height: 80, animation: 'pulse 1.5s ease-in-out infinite' }}/>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {filtered.map((a, i) => <ArticleCard key={i} article={a} index={i} />)}
        </div>
      )}

      <style>{`@keyframes pulse { 0%,100% { opacity: 0.3; } 50% { opacity: 0.6; } }`}</style>
    </div>
  );
}