import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';

const S = {
    page: { minHeight: '100vh', background: '#080613', color: 'rgba(255,255,255,0.88)', fontFamily: 'Inter, sans-serif', padding: '64px 24px 80px' },
    inner: { maxWidth: 720, margin: '0 auto' },
    badge: { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.25)', borderRadius: 99, padding: '6px 14px', fontSize: 12, fontWeight: 700, color: '#8B5CF6', letterSpacing: '0.08em', marginBottom: 28 },
    h1: { fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 200, letterSpacing: '-0.02em', color: 'white', marginBottom: 8, lineHeight: 1.2 },
    updated: { fontSize: 13, color: 'rgba(255,255,255,0.3)', marginBottom: 48 },
    card: { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(139,92,246,0.14)', borderRadius: 16, padding: '28px 32px', marginBottom: 20 },
    cardTitle: { fontSize: 13, fontWeight: 700, color: '#8B5CF6', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 },
    p: { fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, margin: '0 0 12px' },
    ul: { margin: '0 0 0 4px', padding: '0 0 0 20px', color: 'rgba(255,255,255,0.65)', fontSize: 15, lineHeight: 1.9 },
    highlight: { background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 12, padding: '20px 24px', marginBottom: 20 },
    highlightText: { fontSize: 15, fontWeight: 500, color: 'rgba(255,255,255,0.82)', lineHeight: 1.7, margin: 0 },
    footer: { marginTop: 56, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 24, flexWrap: 'wrap' },
    footerLink: { fontSize: 13, color: 'rgba(255,255,255,0.35)', textDecoration: 'none' },
    email: { color: '#8B5CF6', textDecoration: 'none' },
};

export default function PrivacyPolicy() {
    return (
        <div style={S.page}>
            <div style={S.inner}>
                <div style={S.badge}><Lock size={13} /> Privacy</div>
                <h1 style={S.h1}>Privacy Policy</h1>
                <p style={S.updated}>Last updated: June 2026</p>

                <div style={S.highlight}>
                    <p style={S.highlightText}>
                        We do not sell your personal data. We collect only what is necessary to provide and improve your experience on Untangled.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>What We Collect</div>
                    <p style={S.p}>When you use Untangled, we may collect the following:</p>
                    <ul style={S.ul}>
                        <li><strong style={{ color: 'rgba(255,255,255,0.82)' }}>Account data</strong> — your email address, used to identify your account and send platform communications.</li>
                        <li><strong style={{ color: 'rgba(255,255,255,0.82)' }}>Learning progress</strong> — which modules you've completed, your awareness and navigation scores, and onboarding status.</li>
                        <li><strong style={{ color: 'rgba(255,255,255,0.82)' }}>Settings & preferences</strong> — risk profile, notification preferences, and personalization choices.</li>
                        <li><strong style={{ color: 'rgba(255,255,255,0.82)' }}>Usage interactions</strong> — pages visited, tools used, and session behaviour, used to improve recommendations.</li>
                        <li><strong style={{ color: 'rgba(255,255,255,0.82)' }}>Profit plan data</strong> — asset names, entry prices, and targets you enter into the Profit Plan tool.</li>
                    </ul>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>How We Use Your Data</div>
                    <ul style={S.ul}>
                        <li>To deliver and personalise your learning experience</li>
                        <li>To send relevant platform notifications and weekly briefings (if enabled)</li>
                        <li>To maintain and improve the Untangled platform</li>
                        <li>To respond to support requests</li>
                    </ul>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>We Do Not Sell Your Data</div>
                    <p style={S.p}>
                        We do not sell, rent, or trade your personal information to any third party. We do not use your data for advertising purposes.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>Data Retention & Deletion</div>
                    <p style={S.p}>
                        Your data is retained for as long as your account is active. You may request deletion of your account and all associated data at any time by emailing <a href="mailto:support@untangled.app" style={S.email}>support@untangled.app</a>. Requests are processed within 14 business days.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>Third-Party Services</div>
                    <p style={S.p}>
                        Untangled uses third-party infrastructure for hosting and authentication. These providers operate under their own privacy policies and process only the data necessary to deliver the service.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>Contact</div>
                    <p style={{ ...S.p, margin: 0 }}>
                        For any privacy-related queries or data requests, contact us at <a href="mailto:support@untangled.app" style={S.email}>support@untangled.app</a>.
                    </p>
                </div>

                <div style={S.footer}>
                    <Link to="/Disclaimer" style={S.footerLink}>Disclaimer</Link>
                    <Link to="/TermsOfUse" style={S.footerLink}>Terms of Use</Link>
                    <Link to="/Contact" style={S.footerLink}>Contact</Link>
                    <Link to="/" style={S.footerLink}>← Back to App</Link>
                </div>
            </div>
        </div>
    );
}