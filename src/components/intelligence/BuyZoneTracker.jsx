import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';

// Educational buy zones — these are framework levels, not financial advice
const BUY_ZONES = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    color: '#f97316',
    description: 'Digital gold. The market\'s anchor asset.',
    zoneMin: 55000,
    zoneMax: 72000,
    explanation: 'This zone represents historically significant support levels where long-term holders have accumulated.',
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    color: '#60a5fa',
    description: 'Powers most crypto applications.',
    zoneMin: 2800,
    zoneMax: 3800,
    explanation: 'Defined by on-chain cost basis of active addresses and historical accumulation behaviour.',
  },
  {
    symbol: 'XRP',
    name: 'XRP',
    color: '#22d3ee',
    description: 'Institutional payment settlement layer.',
    zoneMin: 0.45,
    zoneMax: 0.75,
    explanation: 'Zone reflects prior breakout levels and long-term holder cost basis.',
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    color: '#a855f7',
    description: 'High-speed smart contract platform.',
    zoneMin: 130,
    zoneMax: 185,
    explanation: 'Based on historical accumulation ranges and previous cycle support.',
  },
  {
    symbol: 'LINK',
    name: 'Chainlink',
    color: '#facc15',
    description: 'Real-world data connector for blockchains.',
    zoneMin: 10,
    zoneMax: 17,
    explanation: 'Reflects prior support ranges and network growth milestones.',
  },
];

let _priceCache = null;
let _priceCacheTime = 0;
const CACHE_MS = 5 * 60 * 1000;

async function getLivePrices() {
  if (_priceCache && Date.now() - _priceCacheTime < CACHE_MS) return _priceCache;
  const ids = 'bitcoin,ethereum,ripple,solana,chainlink';
  try {
    const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`);
    if (!res.ok) throw new Error('fail');
    const data = await res.json();
    _priceCache = {
      BTC: data.bitcoin?.usd,
      ETH: data.ethereum?.usd,
      XRP: data.ripple?.usd,
      SOL: data.solana?.usd,
      LINK: data.chainlink?.usd,
    };
    _priceCacheTime = Date.now();
    return _priceCache;
  } catch {
    return null;
  }
}

function getStatus(price, zoneMin, zoneMax) {
  if (!price) return { label: 'Loading', color: '#6b7280', bg: 'rgba(107,114,128,0.1)', border: 'rgba(107,114,128,0.2)', dot: '#6b7280' };
  if (price >= zoneMin && price <= zoneMax)
    return { label: 'Inside Zone', color: '#4ade80', bg: 'rgba(74,222,128,0.1)', border: 'rgba(74,222,128,0.3)', dot: '#4ade80' };
  if (price > zoneMax) {
    const pctAbove = ((price - zoneMax) / zoneMax) * 100;
    if (pctAbove < 15)
      return { label: 'Approaching', color: '#facc15', bg: 'rgba(250,204,21,0.1)', border: 'rgba(250,204,21,0.3)', dot: '#facc15' };
    return { label: 'Above Zone', color: '#60a5fa', bg: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.2)', dot: '#60a5fa' };
  }
  // Below zone
  const pctBelow = ((zoneMin - price) / zoneMin) * 100;
  if (pctBelow < 10)
    return { label: 'Approaching', color: '#facc15', bg: 'rgba(250,204,21,0.1)', border: 'rgba(250,204,21,0.3)', dot: '#facc15' };
  return { label: 'Below Zone', color: '#a855f7', bg: 'rgba(168,85,247,0.08)', border: 'rgba(168,85,247,0.2)', dot: '#a855f7' };
}

function getDistanceLabel(price, zoneMin, zoneMax) {
  if (!price) return '—';
  if (price >= zoneMin && price <= zoneMax) return 'Currently inside';
  if (price > zoneMax) {
    const pct = (((price - zoneMax) / zoneMax) * 100).toFixed(1);
    return `${pct}% above zone`;
  }
  const pct = (((zoneMin - price) / zoneMin) * 100).toFixed(1);
  return `${pct}% below zone`;
}

function formatPrice(price) {
  if (!price) return '—';
  if (price >= 1000) return `$${price.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  if (price >= 1) return `$${price.toFixed(2)}`;
  return `$${price.toFixed(4)}`;
}

function ZoneBar({ price, zoneMin, zoneMax, color }) {
  const globalMin = zoneMin * 0.5;
  const globalMax = zoneMax * 1.5;
  const range = globalMax - globalMin;
  const zonePctLeft = ((zoneMin - globalMin) / range) * 100;
  const zonePctRight = ((globalMax - zoneMax) / range) * 100;
  const zonePctWidth = 100 - zonePctLeft - zonePctRight;
  const pricePct = price ? Math.min(100, Math.max(0, ((price - globalMin) / range) * 100)) : null;

  return (
    <div style={{ position: 'relative', height: 8, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'visible', margin: '0.5rem 0' }}>
      {/* Zone band */}
      <div style={{ position: 'absolute', left: `${zonePctLeft}%`, width: `${zonePctWidth}%`, top: 0, bottom: 0, background: 'rgba(74,222,128,0.18)', border: '1px solid rgba(74,222,128,0.35)', borderRadius: 3 }} />
      {/* Price marker */}
      {pricePct !== null && (
        <div style={{ position: 'absolute', left: `${pricePct}%`, top: -2, width: 3, height: 12, background: color, borderRadius: 2, transform: 'translateX(-50%)', boxShadow: `0 0 6px ${color}` }} />
      )}
    </div>
  );
}

function AssetZoneCard({ zone, price }) {
  const [showInfo, setShowInfo] = useState(false);
  const status = getStatus(price, zone.zoneMin, zone.zoneMax);
  const distance = getDistanceLabel(price, zone.zoneMin, zone.zoneMax);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ background: 'rgba(10,10,20,0.55)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '0.875rem', padding: '0.9rem 1rem' }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: 24, height: 24, borderRadius: '50%', background: `${zone.color}22`, border: `1px solid ${zone.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.58rem', fontWeight: 800, color: zone.color }}>
            {zone.symbol.slice(0, 1)}
          </div>
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'white' }}>{zone.symbol}</div>
            <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.32)' }}>{zone.name}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ fontSize: '0.62rem', fontWeight: 700, color: status.color, background: status.bg, border: `1px solid ${status.border}`, borderRadius: 999, padding: '0.18rem 0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: status.dot, display: 'inline-block' }}/>
            {status.label}
          </span>
          <button onClick={() => setShowInfo(v => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.3)', padding: 0, display: 'flex' }}>
            <Info size={13} />
          </button>
        </div>
      </div>

      {/* Zone bar */}
      <ZoneBar price={price} zoneMin={zone.zoneMin} zoneMax={zone.zoneMax} color={zone.color} />

      {/* Price + zone labels */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.3rem' }}>
        <div>
          <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.28)', marginBottom: 1 }}>Current Price</div>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'white' }}>{formatPrice(price)}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.28)', marginBottom: 1 }}>Buy Zone</div>
          <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#4ade80' }}>{formatPrice(zone.zoneMin)} – {formatPrice(zone.zoneMax)}</div>
        </div>
      </div>

      {/* Distance */}
      <div style={{ marginTop: '0.4rem', fontSize: '0.65rem', color: 'rgba(255,255,255,0.38)' }}>
        {distance}
      </div>

      {/* Info panel */}
      {showInfo && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '0.6rem', paddingTop: '0.6rem', borderTop: '1px solid rgba(255,255,255,0.06)', fontSize: '0.68rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.55 }}>
          {zone.explanation}
        </motion.div>
      )}
    </motion.div>
  );
}

export default function BuyZoneTracker() {
  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLivePrices().then(p => {
      if (p) setPrices(p);
      setLoading(false);
    });
    const interval = setInterval(() => {
      getLivePrices().then(p => { if (p) setPrices(p); });
    }, CACHE_MS);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif' }}>
      {/* Header */}
      <div style={{ marginBottom: '0.75rem' }}>
        <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', color: '#4ade80', marginBottom: '0.2rem' }}>BUY ZONE TRACKER</div>
        <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>Educational framework · Not financial advice</div>
      </div>

      {/* Disclaimer */}
      <div style={{ background: 'rgba(74,222,128,0.05)', border: '1px solid rgba(74,222,128,0.15)', borderRadius: '0.75rem', padding: '0.65rem 0.9rem', marginBottom: '0.85rem', fontSize: '0.68rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.55 }}>
        <span style={{ color: '#4ade80', fontWeight: 700 }}>Understanding zones, not signals. </span>
        This shows where current prices sit relative to educational buy-zone frameworks. It does not mean buy or sell.
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
        {[
          { color: '#4ade80', label: 'Inside Buy Zone' },
          { color: '#facc15', label: 'Approaching' },
          { color: '#60a5fa', label: 'Neutral / Above' },
        ].map(l => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.62rem', color: 'rgba(255,255,255,0.45)' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: l.color, display: 'inline-block' }}/>
            {l.label}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {BUY_ZONES.map(zone => (
          <AssetZoneCard key={zone.symbol} zone={zone} price={loading ? null : prices[zone.symbol]} />
        ))}
      </div>
    </div>
  );
}