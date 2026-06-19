import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, TrendingUp, TrendingDown, Plus, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const ALL_ASSETS = [
  { symbol: 'BTC', name: 'Bitcoin',   color: '#f97316', id: 'bitcoin',   desc: 'Digital gold. The original store of value.' },
  { symbol: 'ETH', name: 'Ethereum',  color: '#60a5fa', id: 'ethereum',  desc: 'Powers most crypto apps and smart contracts.' },
  { symbol: 'XRP', name: 'XRP',       color: '#22d3ee', id: 'ripple',    desc: 'Fast, low-cost international payments.' },
  { symbol: 'SOL', name: 'Solana',    color: '#a855f7', id: 'solana',    desc: 'High-speed smart contract platform.' },
  { symbol: 'LINK', name: 'Chainlink', color: '#facc15', id: 'chainlink', desc: 'Connects real data to blockchains.' },
];

function formatPrice(price) {
  if (!price) return '—';
  if (price >= 1000) return `$${price.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  if (price >= 1) return `$${price.toFixed(2)}`;
  return `$${price.toFixed(4)}`;
}

const STORAGE_KEY = 'untangled_watchlist';

function loadWatchlist() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '["BTC","ETH"]'); }
  catch { return ['BTC', 'ETH']; }
}
function saveWatchlist(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

let _priceCache = null;
let _priceCacheTime = 0;
const CACHE_MS = 5 * 60 * 1000;

async function getPrices() {
  if (_priceCache && Date.now() - _priceCacheTime < CACHE_MS) return _priceCache;
  const ids = ALL_ASSETS.map(a => a.id).join(',');
  try {
    const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`);
    if (!res.ok) throw new Error('fail');
    const data = await res.json();
    const mapped = {};
    ALL_ASSETS.forEach(a => {
      if (data[a.id]) {
        mapped[a.symbol] = { price: data[a.id].usd, change24h: data[a.id].usd_24h_change };
      }
    });
    _priceCache = mapped;
    _priceCacheTime = Date.now();
    return mapped;
  } catch {
    return {};
  }
}

function WatchedAssetCard({ asset, priceData, onRemove }) {
  const pd = priceData || {};
  const isUp = pd.change24h >= 0;
  const changeColor = isUp ? '#4ade80' : '#fb923c';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      style={{ background: 'rgba(10,10,20,0.55)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '0.875rem', padding: '0.875rem 0.95rem', position: 'relative' }}
    >
      <button
        onClick={() => onRemove(asset.symbol)}
        style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.2)', padding: 2 }}
      >
        <X size={11} />
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.55rem' }}>
        <div style={{ width: 26, height: 26, borderRadius: '50%', background: `${asset.color}22`, border: `1px solid ${asset.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.58rem', fontWeight: 800, color: asset.color }}>
          {asset.symbol.slice(0, 1)}
        </div>
        <div>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'white', lineHeight: 1 }}>{asset.symbol}</div>
          <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.32)' }}>{asset.name}</div>
        </div>
      </div>

      <div style={{ fontSize: '1rem', fontWeight: 800, color: 'white', marginBottom: '0.3rem' }}>
        {formatPrice(pd.price)}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
        {isUp ? <TrendingUp size={10} color={changeColor}/> : <TrendingDown size={10} color={changeColor}/>}
        <span style={{ fontSize: '0.72rem', fontWeight: 600, color: changeColor }}>
          {pd.change24h != null ? `${isUp ? '+' : ''}${pd.change24h.toFixed(2)}%` : '—'}
        </span>
        <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.28)' }}>24h</span>
      </div>

      <p style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.32)', lineHeight: 1.45, margin: '0.5rem 0 0' }}>{asset.desc}</p>
    </motion.div>
  );
}

export default function PersonalWatchlist() {
  const [watched, setWatched] = useState(loadWatchlist);
  const [prices, setPrices] = useState({});
  const [showAdd, setShowAdd] = useState(false);

  const loadPrices = useCallback(async () => {
    const p = await getPrices();
    setPrices(p);
  }, []);

  useEffect(() => {
    loadPrices();
    const interval = setInterval(loadPrices, CACHE_MS);
    return () => clearInterval(interval);
  }, [loadPrices]);

  const addAsset = (symbol) => {
    if (watched.includes(symbol)) return;
    const next = [...watched, symbol];
    setWatched(next);
    saveWatchlist(next);
    setShowAdd(false);
  };

  const removeAsset = (symbol) => {
    const next = watched.filter(s => s !== symbol);
    setWatched(next);
    saveWatchlist(next);
  };

  const watchedAssets = ALL_ASSETS.filter(a => watched.includes(a.symbol));
  const unwatched = ALL_ASSETS.filter(a => !watched.includes(a.symbol));

  return (
    <div style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <div>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', color: '#facc15', marginBottom: '0.2rem' }}>MY WATCHLIST</div>
          <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>Your personal asset tracker</div>
        </div>
        {unwatched.length > 0 && (
          <button
            onClick={() => setShowAdd(v => !v)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.68rem', fontWeight: 600, color: '#facc15', background: 'rgba(250,204,21,0.08)', border: '1px solid rgba(250,204,21,0.2)', borderRadius: 999, padding: '0.25rem 0.65rem', cursor: 'pointer' }}
          >
            <Plus size={11} /> Add Asset
          </button>
        )}
      </div>

      {/* Add panel */}
      <AnimatePresence>
        {showAdd && unwatched.length > 0 && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} style={{ overflow: 'hidden', marginBottom: '0.75rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '0.75rem', padding: '0.65rem 0.875rem' }}>
              <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.38)', marginBottom: '0.5rem' }}>Select to add:</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {unwatched.map(a => (
                  <button
                    key={a.symbol}
                    onClick={() => addAsset(a.symbol)}
                    style={{ fontSize: '0.68rem', fontWeight: 600, color: a.color, background: `${a.color}10`, border: `1px solid ${a.color}30`, borderRadius: 999, padding: '0.25rem 0.65rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    <Star size={10} />{a.symbol}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {watchedAssets.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'rgba(255,255,255,0.28)', fontSize: '0.78rem' }}>
          Add assets above to start tracking them here.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(155px, 1fr))', gap: '0.65rem' }}>
          <AnimatePresence>
            {watchedAssets.map(a => (
              <WatchedAssetCard key={a.symbol} asset={a} priceData={prices[a.symbol]} onRemove={removeAsset} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}