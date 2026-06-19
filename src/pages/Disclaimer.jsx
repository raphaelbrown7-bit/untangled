import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

const S = {
    page: { minHeight: '100vh', background: '#080613', color: 'rgba(255,255,255,0.88)', fontFamily: 'Inter, sans-serif', padding: '64px 24px 80px' },
    inner: { maxWidth: 720, margin: '0 auto' },
    badge: { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.25)', borderRadius: 99, padding: '6px 14px', fontSize: 12, fontWeight: 700, color: '#8B5CF6', letterSpacing: '0.08em', marginBottom: 28 },
    h1: { fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 200, letterSpacing: '-0.02em', color: 'white', marginBottom: 8, lineHeight: 1.2 },
    updated: { fontSize: 13, color: 'rgba(255,255,255,0.3)', marginBottom: 48 },
    card: { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(139,92,246,0.14)', borderRadius: 16, padding: '28px 32px', marginBottom: 20 },
    cardTitle: { fontSize: 13, fontWeight: 700, color: '#8B5CF6', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 },
    p: { fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, margin: 0 },
    highlight: { background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 12, padding: '20px 24px', marginBottom: 20 },
    highlightText: { fontSize: 15, fontWeight: 500, color: 'rgba(255,255,255,0.82)', lineHeight: 1.7, margin: 0 },
    footer: { marginTop: 56, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 24, flexWrap: 'wrap' },
    footerLink: { fontSize: 13, color: 'rgba(255,255,255,0.35)', textDecoration: 'none' },
};

export default function Disclaimer() {
    return (
        <div style={S.page}>
            <div style={S.inner}>
                <div style={S.badge}><ShieldAlert size={13} /> Legal Notice</div>
                <h1 style={S.h1}>Disclaimer</h1>
                <p style={S.updated}>Last updated: June 2026</p>

                <div style={S.highlight}>
                    <p style={S.highlightText}>
                        Untangled is an educational platform. Nothing on this platform constitutes financial, investment, legal, or tax advice. All content is for informational and educational purposes only.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>Not Financial Advice</div>
                    <p style={S.p}>
                        The content, tools, market analysis, wave interpretations, profit plan frameworks, and all other materials provided on Untangled are strictly educational. They do not constitute and should not be construed as financial advice, investment recommendations, solicitations to buy or sell any asset, or professional financial guidance of any kind.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>Cryptocurrency Risk</div>
                    <p style={S.p}>
                        Cryptocurrency and digital assets involve substantial risk of loss. Prices can be extremely volatile. The value of any digital asset may decline rapidly and could fall to zero. Past performance is not indicative of future results. You should never invest money you cannot afford to lose entirely.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>No Professional Relationship</div>
                    <p style={S.p}>
                        Using Untangled does not create any professional relationship — financial, legal, or otherwise — between you and Untangled or its operators. We are not your financial advisor, broker, attorney, or tax professional.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>Your Responsibility</div>
                    <p style={S.p}>
                        All investment and financial decisions you make are solely your own responsibility. You are encouraged to conduct your own independent research and to consult a qualified, licensed financial advisor, tax professional, or legal counsel before making any financial decisions.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>Market Data & Analysis</div>
                    <p style={S.p}>
                        Any market data, wave analysis, signal/noise indicators, or narrative assessments presented on this platform reflect the editorial opinions of the Untangled team. They are provided for educational context only and may be inaccurate, incomplete, or outdated. Do not rely on them as the basis for any financial decision.
                    </p>
                </div>

                <div style={S.footer}>
                    <Link to="/PrivacyPolicy" style={S.footerLink}>Privacy Policy</Link>
                    <Link to="/TermsOfUse" style={S.footerLink}>Terms of Use</Link>
                    <Link to="/Contact" style={S.footerLink}>Contact</Link>
                    <Link to="/" style={S.footerLink}>← Back to App</Link>
                </div>
            </div>
        </div>
    );
}