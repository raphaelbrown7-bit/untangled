import { motion } from 'framer-motion';

const ff = '"Inter", ui-sans-serif, system-ui, sans-serif';

const YOUTUBE_CHANNELS = [
    {
        name: 'Altcoin Daily',
        description: 'Daily crypto news in plain language. What happened, why it matters — nothing more.',
        tag: 'Daily News',
        why: 'One of the most consistent daily crypto news formats. Keeps you informed without hype or price predictions.',
        url: 'https://www.youtube.com/c/AltcoinDaily',
    },
    {
        name: 'Kamilah Stevenson',
        description: 'Covers crypto news with a strong focus on risk awareness and responsible market approach. Breaks down what\'s happening without telling you what to buy.',
        tag: 'News & Risk',
        why: 'One of the few creators who consistently ties news back to risk management and investor behavior.',
        url: 'https://www.youtube.com/@drkamilahstevenson',
    },
    {
        name: 'Benjamin Cowen',
        description: 'On-chain data and cycle analysis. Math-based, zero emotion, zero price predictions.',
        tag: 'Cycle Analysis',
        why: 'His framework for reading market cycles with data aligns directly with how Untangled thinks about Wave positioning.',
        url: 'https://www.youtube.com/@benjaminjcowen',
    },
    {
        name: 'Coin Bureau',
        description: 'Deep research on crypto projects and market fundamentals. No sponsorship bias, no pumping.',
        tag: 'Fundamentals',
        why: 'Consistently one of the most research-heavy channels in the space. Great for understanding what a project actually does.',
        url: 'https://www.youtube.com/@CoinBureau',
    },
    {
        name: 'Lyn Alden',
        description: 'Macro economics and Bitcoin. Institutional-level thinking made accessible.',
        tag: 'Macro',
        why: 'Helps you understand the bigger financial picture that crypto sits inside — essential context for Wave analysis.',
        url: 'https://www.youtube.com/@LynAldenMedia',
    },
    {
        name: 'Anthony Pompliano',
        description: 'Bitcoin fundamentals and long-term conviction. Accessible for beginners.',
        tag: 'Bitcoin',
        why: 'Consistent long-term Bitcoin perspective without short-term noise.',
        url: 'https://www.youtube.com/@AnthonyPompliano',
    },
    {
        name: 'Raoul Pal',
        description: 'Big picture macro cycles and digital asset framework. For those who want the 30,000 foot view.',
        tag: 'Big Picture',
        why: 'Rare macro-level thinking that connects global economics to crypto cycles.',
        url: 'https://www.youtube.com/@RaoulPalTJM',
    },
];

const X_ACCOUNTS = [
    {
        name: 'Eleanor Terrett',
        handle: '@EleanorTerrett',
        description: 'Verified journalist and host of Crypto in America. Breaks US crypto regulation and policy news before almost anyone else.',
        tag: 'Regulation & Policy',
        why: 'If something is happening in Washington with crypto, Eleanor reports it first and accurately.',
        url: 'https://x.com/EleanorTerrett',
    },
    {
        name: 'Crypto in America',
        handle: '@CryptoAmerica_',
        description: "Eleanor Terrett's show covering US crypto policy, regulation and institutional developments. Straight news, no commentary.",
        tag: 'News & Policy',
        why: 'The most reliable source for understanding how regulation is shaping the market in real time.',
        url: 'https://x.com/CryptoAmerica_',
    },
    {
        name: 'Nic Carter',
        handle: '@nic__carter',
        description: 'On-chain researcher and partner at Castle Island Ventures. Data-driven, frequently corrects misinformation in the space.',
        tag: 'On-Chain Research',
        why: 'Cuts through narratives with actual data. Follow him to understand what\'s real vs what\'s noise.',
        url: 'https://x.com/nic__carter',
    },
    {
        name: 'Lyn Alden',
        handle: '@LynAldenContact',
        description: 'Macro economist covering Bitcoin and global monetary systems. Research-first, long-form thinking.',
        tag: 'Macro & Bitcoin',
        why: 'Her threads are some of the most substantive macro analysis available for free anywhere.',
        url: 'https://x.com/LynAldenContact',
    },
    {
        name: 'Dhruv Bansal',
        handle: '@dhruvbansal',
        description: 'Co-founder of Unchained Capital. Deep Bitcoin on-chain research, no noise.',
        tag: 'Bitcoin Research',
        why: 'Technical and research-focused. For users who want to go deeper on Bitcoin fundamentals.',
        url: 'https://x.com/dhruvbansal',
    },
];

function YouTubeIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#FF0000">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
    );
}

function XIcon() {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
    );
}

function Tag({ label }) {
    return (
        <span style={{
            fontSize: '0.6rem', fontWeight: 700, padding: '0.2rem 0.6rem',
            borderRadius: 999, background: 'rgba(139,92,246,0.18)',
            border: '1px solid rgba(139,92,246,0.3)', color: '#a78bfa',
            whiteSpace: 'nowrap', letterSpacing: '0.04em',
        }}>
            {label}
        </span>
    );
}

function SourceCard({ name, handle, description, tag, why, url, type, index }) {
    const isYT = type === 'youtube';
    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.055, duration: 0.3 }}
            style={{
                background: '#111020',
                border: '1px solid rgba(139,92,246,0.15)',
                borderRadius: '1rem',
                padding: '1.1rem 1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* ambient top-right glow */}
            <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, background: 'radial-gradient(circle, rgba(139,92,246,0.1), transparent 70%)', pointerEvents: 'none' }} />

            {/* Header row */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flex: 1, minWidth: 0 }}>
                    {/* Platform icon */}
                    <div style={{
                        width: 32, height: 32, borderRadius: '0.55rem', flexShrink: 0,
                        background: isYT ? 'rgba(255,0,0,0.1)' : 'rgba(255,255,255,0.06)',
                        border: isYT ? '1px solid rgba(255,0,0,0.2)' : '1px solid rgba(255,255,255,0.12)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        {isYT ? <YouTubeIcon /> : <XIcon />}
                    </div>
                    <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'white', lineHeight: 1.2 }}>{name}</div>
                        {handle && (
                            <div style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)', marginTop: '0.08rem' }}>{handle}</div>
                        )}
                    </div>
                </div>
                <Tag label={tag} />
            </div>

            {/* Description */}
            <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.52)', lineHeight: 1.6, margin: 0 }}>
                {description}
            </p>

            {/* Why we recommend */}
            <div style={{
                background: 'rgba(139,92,246,0.07)',
                border: '1px solid rgba(139,92,246,0.14)',
                borderRadius: '0.65rem',
                padding: '0.6rem 0.8rem',
            }}>
                <div style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(139,92,246,0.7)', marginBottom: '0.22rem' }}>WHY UNTANGLED RECOMMENDS THIS</div>
                <p style={{ fontSize: '0.74rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.55, margin: 0 }}>{why}</p>
            </div>

            {/* Button */}
            <div>
                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                        padding: '0.48rem 1.1rem', borderRadius: '0.6rem',
                        background: 'transparent',
                        border: '1px solid rgba(139,92,246,0.38)',
                        color: '#a78bfa', fontSize: '0.76rem', fontWeight: 600,
                        textDecoration: 'none', cursor: 'pointer',
                        transition: 'all 0.15s ease',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(139,92,246,0.14)'; e.currentTarget.style.borderColor = 'rgba(139,92,246,0.6)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(139,92,246,0.38)'; }}
                >
                    {isYT ? <YouTubeIcon /> : <XIcon />}
                    {isYT ? 'Watch' : 'Follow'}
                </a>
            </div>
        </motion.div>
    );
}

function SectionDivider({ label }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', margin: '0.5rem 0 1.1rem' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(139,92,246,0.14)' }} />
            <span style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.14em', color: 'rgba(139,92,246,0.55)', whiteSpace: 'nowrap' }}>{label}</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(139,92,246,0.14)' }} />
        </div>
    );
}

export default function TrustedSources() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            style={{ fontFamily: ff }}
        >
            {/* ── YouTube Section ── */}
            <div style={{ marginBottom: '2rem' }}>
                <div style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.35rem' }}>
                        <div style={{ width: 28, height: 28, borderRadius: '0.45rem', background: 'rgba(255,0,0,0.12)', border: '1px solid rgba(255,0,0,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <YouTubeIcon />
                        </div>
                        <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'white', margin: 0 }}>Trusted YouTube Channels</h3>
                    </div>
                    <p style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.38)', margin: 0, fontStyle: 'italic' }}>
                        Curated for education. Zero hype. Zero price predictions.
                    </p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '0.75rem' }}>
                    {YOUTUBE_CHANNELS.map((ch, i) => (
                        <SourceCard key={ch.name} {...ch} type="youtube" index={i} />
                    ))}
                </div>
            </div>

            {/* ── Divider ── */}
            <SectionDivider label="TRUSTED VOICES ON X" />

            {/* ── X / Twitter Section ── */}
            <div style={{ marginBottom: '2rem' }}>
                <div style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.35rem' }}>
                        <div style={{ width: 28, height: 28, borderRadius: '0.45rem', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <XIcon />
                        </div>
                        <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'white', margin: 0 }}>Trusted Voices on X</h3>
                    </div>
                    <p style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.38)', margin: 0, fontStyle: 'italic' }}>
                        Journalism and research only. No price calls. No hype.
                    </p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '0.75rem' }}>
                    {X_ACCOUNTS.map((acc, i) => (
                        <SourceCard key={acc.name} {...acc} type="x" index={i} />
                    ))}
                </div>
            </div>

            {/* ── Disclaimer ── */}
            <div style={{
                borderRadius: '0.875rem',
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
                padding: '1rem 1.25rem',
                marginTop: '0.5rem',
            }}>
                <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.38)', lineHeight: 1.7, margin: '0 0 0.4rem' }}>
                    These sources are curated for educational value only. Untangled does not endorse any specific investment advice from these creators or accounts. Always conduct your own research before making any financial decisions.
                </p>
                <p style={{ fontSize: '0.63rem', color: 'rgba(255,255,255,0.22)', margin: 0, fontStyle: 'italic' }}>
                    Last reviewed: June 2026
                </p>
            </div>
        </motion.div>
    );
}