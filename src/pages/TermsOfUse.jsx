import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';

const S = {
    page: { minHeight: '100vh', background: '#080613', color: 'rgba(255,255,255,0.88)', fontFamily: 'Inter, sans-serif', padding: '64px 24px 80px' },
    inner: { maxWidth: 720, margin: '0 auto' },
    badge: { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.25)', borderRadius: 99, padding: '6px 14px', fontSize: 12, fontWeight: 700, color: '#8B5CF6', letterSpacing: '0.08em', marginBottom: 28 },
    h1: { fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 200, letterSpacing: '-0.02em', color: 'white', marginBottom: 8, lineHeight: 1.2 },
    updated: { fontSize: 13, color: 'rgba(255,255,255,0.3)', marginBottom: 48 },
    card: { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(139,92,246,0.14)', borderRadius: 16, padding: '28px 32px', marginBottom: 20 },
    cardTitle: { fontSize: 13, fontWeight: 700, color: '#8B5CF6', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 },
    p: { fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, margin: '0 0 12px' },
    pLast: { fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, margin: 0 },
    ul: { margin: '0 0 0 4px', padding: '0 0 0 20px', color: 'rgba(255,255,255,0.65)', fontSize: 15, lineHeight: 1.9 },
    highlight: { background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 12, padding: '20px 24px', marginBottom: 20 },
    highlightText: { fontSize: 15, fontWeight: 500, color: 'rgba(255,255,255,0.82)', lineHeight: 1.7, margin: 0 },
    footer: { marginTop: 56, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 24, flexWrap: 'wrap' },
    footerLink: { fontSize: 13, color: 'rgba(255,255,255,0.35)', textDecoration: 'none' },
    email: { color: '#8B5CF6', textDecoration: 'none' },
};

export default function TermsOfUse() {
    return (
        <div style={S.page}>
            <div style={S.inner}>
                <div style={S.badge}><FileText size={13} /> Legal</div>
                <h1 style={S.h1}>Terms of Use</h1>
                <p style={S.updated}>Last updated: June 2026</p>

                <div style={S.highlight}>
                    <p style={S.highlightText}>
                        By accessing or using Untangled, you agree to these Terms of Use. Please read them carefully before continuing.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>1. Acceptance of Terms</div>
                    <p style={S.pLast}>
                        By creating an account or accessing any part of the Untangled platform, you confirm that you have read, understood, and agree to be bound by these Terms of Use and our Privacy Policy. If you do not agree, you must not use the platform.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>2. Educational Use Only</div>
                    <p style={S.p}>
                        Untangled is an educational platform. All content — including market analysis, wave interpretations, profit plan frameworks, lessons, and tools — is provided for informational and educational purposes only.
                    </p>
                    <p style={S.pLast}>
                        Nothing on this platform constitutes financial, investment, legal, or tax advice. You are solely responsible for any decisions you make based on content accessed here.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>3. Subscriptions & Billing</div>
                    <p style={S.p}>
                        Untangled offers subscription-based access. By subscribing, you authorise us to charge your payment method on a recurring basis at the rate presented at checkout.
                    </p>
                    <ul style={S.ul}>
                        <li>Subscriptions automatically renew unless cancelled before the renewal date.</li>
                        <li>You may cancel at any time via your account settings or by contacting support.</li>
                        <li>Cancellation takes effect at the end of the current billing period.</li>
                    </ul>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>4. Refund Policy</div>
                    <p style={S.p}>
                        New subscribers are eligible for a full refund within <strong style={{ color: 'rgba(255,255,255,0.82)' }}>7 days</strong> of their initial subscription payment. To request a refund, email <a href="mailto:support@untangled.app" style={S.email}>support@untangled.app</a> with your account email and reason.
                    </p>
                    <p style={S.pLast}>
                        Refunds are not available after the 7-day window or for subscription renewals. Refund requests are processed within 5–10 business days.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>5. Intellectual Property</div>
                    <p style={S.pLast}>
                        All content, tools, copy, design, frameworks, and educational materials on Untangled are the intellectual property of Untangled and its operators. You may not reproduce, redistribute, resell, or create derivative works from any platform content without express written permission.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>6. Acceptable Use</div>
                    <p style={S.p}>You agree not to:</p>
                    <ul style={S.ul}>
                        <li>Share account credentials with others</li>
                        <li>Scrape, copy, or redistribute platform content</li>
                        <li>Use the platform for any unlawful purpose</li>
                        <li>Attempt to reverse engineer or gain unauthorised access to any part of the platform</li>
                    </ul>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>7. Limitation of Liability</div>
                    <p style={S.p}>
                        To the maximum extent permitted by law, Untangled and its operators shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of the platform, including any financial losses resulting from decisions made based on platform content.
                    </p>
                    <p style={S.pLast}>
                        The platform is provided "as is" without warranties of any kind, express or implied.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>8. Changes to Terms</div>
                    <p style={S.pLast}>
                        We may update these Terms from time to time. Continued use of the platform after changes constitutes acceptance of the updated Terms. Material changes will be communicated via email or in-platform notice.
                    </p>
                </div>

                <div style={S.card}>
                    <div style={S.cardTitle}>9. Contact</div>
                    <p style={S.pLast}>
                        For questions about these Terms, email <a href="mailto:support@untangled.app" style={S.email}>support@untangled.app</a>.
                    </p>
                </div>

                <div style={S.footer}>
                    <Link to="/Disclaimer" style={S.footerLink}>Disclaimer</Link>
                    <Link to="/PrivacyPolicy" style={S.footerLink}>Privacy Policy</Link>
                    <Link to="/Contact" style={S.footerLink}>Contact</Link>
                    <Link to="/" style={S.footerLink}>← Back to App</Link>
                </div>
            </div>
        </div>
    );
}