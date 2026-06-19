import { useState, useEffect, useCallback } from 'react';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';

const ASSET_META = {
  BTC:  { name: 'Bitcoin',   color: '#f97316', desc: 'The original digital store of value. Often leads the market.' },
  ETH:  { name: 'Ethereum',  color: '#60a5fa', desc: 'Powers most crypto apps and smart contracts.' },
  XRP:  { name: 'XRP',       color: '#22d3ee', desc: 'Focused on fast, low-cost international payments.' },
  SOL:  { name: 'Solana',    color: '#a855f7', desc: 'High-speed blockchain popular with apps and developers.' },
  LINK: { name: 'Chainlink', color: '#facc15', desc: 'Connects real-world data to blockchain smart contracts.' },
};

const ASSET_IDS = {
  BTC:  'bitcoin',
  ETH:  'ethereum',
  XRP:  'ripple',
  SOL:  'solana',
  LINK: 'chainlink',
};

const MOMENTUM_CONFIG = {
  expanding: { label: 'Expanding', color: '#a855f7', bg: 'rgba(168,85,247,0.1)', border: 'rgba(168,85,247,0.25)' },
  building:  { label: 'Building',  color: '#4ade80', bg: 'rgba(74,222,128,0.08)', border: 'rgba(74,222,128,0.2)' },
  neutral:   { label: 'Neutral',   color: '#60a5fa', bg: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.2)' },
  cooling:   { label: 'Cooling',   color: '#fb923c', bg: 'rgba(251,146,60,0.08)', border: 'rgba(251,146,60,0.2)' },
};

function getMomentum(change24h, change7d) {
  if (change7d > 10 && change24h > 1) return 'expanding';
  if (change7d > 3 && change24h > 0) return 'building';
  if (change24h < -3 || change7d < -5) return 'cooling';
  return 'neutral';
}

function formatPrice(price) {
  if (price >= 1000) return `$${price.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  if (price >= 1)    return `$${price.toFixed(2)}`;
  return `$${price.toFixed(4)}`;
}

function formatMarketCap(mc) {
  if (!mc) return '—';
  if (mc >= 1e12) return `$${(mc / 1e12).toFixed(2)}T`;
  if (mc >= 1e9)  return `$${(mc / 1e9).toFixed(1)}B`;
  return `$${(mc / 1e6).toFixed(0)}M`;
}

function MiniSparkline({ data, positive }) {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const W = 72, H = 28, pad = 2;
  const points = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (W - pad * 2);
    const y = H - pad - ((v - min) / range) * (H - pad * 2);
    return `${x},${y}`;
  }).join(' ');
  const lineColor = positive ? '#4ade80' : '#fb923c';
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
      <polyline points={points} fill="none" stroke={lineColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.7}/>
    </svg>
  );
}

function AssetCard({ asset }) {
  const [expanded, setExpanded] = useState(false);
  const mom = MOMENTUM_CONFIG[getMomentum(asset.change24h, asset.change7d)];
  const isUp = asset.change24h >= 0;
  const is7Up = asset.change7d >= 0;
  const changeColor = isUp ? '#4ade80' : '#fb923c';
  const meta = ASSET_META[asset.symbol] || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => setExpanded(v => !v)}
      style={{
        background: 'rgba(10,10,20,0.55)', backdropFilter: 'blur(6px)',
        border: '1px solid rgba(255,255,255,0.08)', borderRadius: '1rem',
        padding: '1rem', cursor: 'pointer', transition: 'border-color 0.2s',
      }}
    >
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: `${meta.color}22`, border: `1px solid ${meta.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 800, color: meta.color }}>
            {asset.symbol.slice(0, 1)}
          </div>
          <div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'white', lineHeight: 1 }}>{asset.symbol}</div>
            <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)' }}>{meta.name}</div>
          </div>
        </div>
        <MiniSparkline data={asset.sparkline} positive={isUp} />
      </div>

      {/* Price + 24h */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.6rem' }}>
        <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'white', lineHeight: 1 }}>{formatPrice(asset.price)}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
          {isUp ? <TrendingUp size={11} color={changeColor} strokeWidth={2.5}/> : <TrendingDown size={11} color={changeColor} strokeWidth={2.5}/>}
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: changeColor }}>{isUp ? '+' : ''}{asset.change24h?.toFixed(2)}%</span>
        </div>
      </div>

      {/* 7d + momentum */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.38)' }}>7d: <span style={{ color: is7Up ? '#4ade80' : '#fb923c', fontWeight: 600 }}>{is7Up ? '+' : ''}{asset.change7d?.toFixed(1)}%</span></span>
        <span style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.04em', color: mom.color, background: mom.bg, border: `1px solid ${mom.border}`, borderRadius: '999px', padding: '0.15rem 0.45rem' }}>{mom.label}</span>
      </div>

      {/* Expanded detail */}
      {expanded && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.6rem' }}>
            <div><div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', marginBottom: 2 }}>Market Cap</div><div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'white' }}>{formatMarketCap(asset.marketCap)}</div></div>
            <div><div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', marginBottom: 2 }}>Volume 24h</div><div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'white' }}>{formatMarketCap(asset.volume)}</div></div>
          </div>
          <p style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.42)', lineHeight: 1.55, margin: 0 }}>{meta.desc}</p>
        </motion.div>
      )}
    </motion.div>
  );
}

// Cache last fetch to avoid hammering API
let _cache = null;
let _cacheTime = 0;
const CACHE_MS = 5 * 60 * 1000; // 5 minutes

async function fetchPrices() {
  if (_cache && Date.now() - _cacheTime < CACHE_MS) return _cache;
  const ids = Object.values(ASSET_IDS).join(',');
  const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&sparkline=true&price_change_percentage=7d`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('API error');
  const data = await res.json();
  _cache = data;
  _cacheTime = Date.now();
  return data;
}

export default function LiveMarketTracker() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const symbolFromId = (id) => Object.entries(ASSET_IDS).find(([, v]) => v === id)?.[0];

  const load = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) {
      _cache = null;
      setRefreshing(true);
    }
    try {
      const data = await fetchPrices();
      const mapped = data.map(coin => {
        const symbol = symbolFromId(coin.id);
        const sparkline = coin.sparklines?.price?.slice(-12) || coin.sparkline_in_7d?.price?.slice(-12) || [];
        return {
          symbol,
          price: coin.current_price,
          change24h: coin.price_change_percentage_24h,
          change7d: coin.price_change_percentage_7d_in_currency,
          marketCap: coin.market_cap,
          volume: coin.total_volume,
          sparkline,
        };
      }).filter(a => a.symbol);
      // Keep defined order
      const order = ['BTC', 'ETH', 'XRP', 'SOL', 'LINK'];
      mapped.sort((a, b) => order.indexOf(a.symbol) - order.indexOf(b.symbol));
      setAssets(mapped);
      setError(null);
      setLastUpdated(new Date());
    } catch (e) {
      setError('Unable to load live prices. Showing indicative data.');
      // Fallback static
      setAssets([
        { symbol: 'BTC',  price: 67420, change24h: 2.4,  change7d: 8.1,  marketCap: 1.32e12, volume: 28e9, sparkline: [62,60,61,63,61,64,66,65,67,68,67,69] },
        { symbol: 'ETH',  price: 3520,  change24h: 1.8,  change7d: 5.2,  marketCap: 422e9,   volume: 12e9, sparkline: [58,57,59,58,60,59,61,62,61,63,62,63] },
        { symbol: 'XRP',  price: 0.628, change24h: -0.9, change7d: -1.2, marketCap: 35e9,    volume: 1.8e9, sparkline: [52,53,51,52,50,52,53,51,52,51,53,52] },
        { symbol: 'SOL',  price: 178.4, change24h: 3.1,  change7d: 12.4, marketCap: 82e9,    volume: 4e9,  sparkline: [55,57,56,58,60,59,62,64,63,66,65,68] },
        { symbol: 'LINK', price: 14.82, change24h: -1.4, change7d: -2.8, marketCap: 9e9,     volume: 580e6, sparkline: [60,59,61,60,59,58,60,59,61,60,58,59] },
      ]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
    const interval = setInterval(() => load(), CACHE_MS);
    return () => clearInterval(interval);
  }, [load]);

  return (
    <div style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif', marginBottom: '1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <div>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', color: '#a855f7', marginBottom: '0.2rem' }}>LIVE MARKET TRACKER</div>
          <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>Understanding, not predicting.</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {lastUpdated && <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)' }}>{lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>}
          <button
            onClick={() => load(true)}
            disabled={refreshing}
            style={{ background: 'none', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.4rem', padding: '0.25rem 0.5rem', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
          >
            <RefreshCw size={10} style={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }} />
          </button>
        </div>
      </div>

      {error && (
        <div style={{ fontSize: '0.7rem', color: '#fb923c', background: 'rgba(251,146,60,0.08)', border: '1px solid rgba(251,146,60,0.2)', borderRadius: '0.5rem', padding: '0.4rem 0.75rem', marginBottom: '0.75rem' }}>
          {error}
        </div>
      )}

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))', gap: '0.75rem' }}>
          {[1,2,3,4,5].map(i => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '1rem', height: 120, animation: 'pulse 1.5s ease-in-out infinite' }}/>
          ))}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))', gap: '0.75rem' }}>
          {assets.map(a => <AssetCard key={a.symbol} asset={a} />)}
        </div>
      )}

      <div style={{ marginTop: '0.6rem', fontSize: '0.62rem', color: 'rgba(255,255,255,0.2)', textAlign: 'right' }}>
        Tap any asset to see details · Not financial advice
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } @keyframes pulse { 0%,100% { opacity: 0.3; } 50% { opacity: 0.6; } }`}</style>
    </div>
  );
}