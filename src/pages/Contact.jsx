import { Link } from 'react-router-dom';
import { Mail, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const FAQS = [
    {
        q: 'How do I cancel my subscription?',
        a: 'You can cancel at any time by going to Settings → Billing, or by emailing support@untangled.app. Your access continues until the end of your current billing period. No further charges will be made after cancellation.'
    },
    {
        q: 'What is the refund policy?',
        a: 'New subscribers are eligible for a full refund within 7 days of their first payment. Email support@untangled.app with your account email and we will process it within 5–10 business days. Refunds are not available after the 7-day window or on renewal charges.'
    },
    {
        q: 'My progress is not saving — what should I do?',
        a: 'First, ensure you are logged in with the same account you originally signed up with. Try refreshing the page. If the issue persists, email us at support@untangled.app with your account email and a description of what is not saving.'
    },
    {
        q: 'Is any of this financial advice?',
        a: 'No. Untangled is strictly an educational platform. Nothing here constitutes financial, investment, legal, or tax advice. All content is for educational purposes only. Please consult a qualified financial advisor before making any investment decisions.'
    },
    {
        q: 'How often is the market data and analysis updated?',
        a: 'The Weekly Briefing is published every Monday. Daily Intelligence articles are updated frequently throughout the week. Market orientation, signal/noise state, and the CryptoGPS are reviewed and updated by the Untangled team at least weekly, or when significant structural changes occur.'
    },
    {
        q: 'Can I access Untangled on my phone?',
        a: 'Yes. Untangled is fully responsive and works on all modern mobile browsers. Open your app URL in Safari (iOS) or Chrome (Android) for the best experience.'
    },
];

const S = {
    page: { minHeight: '100vh', background: '#080613', color: 'rgba(255,255,255,0.88)', fontFamily: 'Inter, sans-serif', padding: '64px 24px 80px' },
    inner: { maxWidth: 720, margin: '0 auto' },
    badge: { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.25)', borderRadius: 99, padding: '6px 14px', fontSize: 12, fontWeight: 700, color: '#8B5CF6', letterSpacing: '0.08em', marginBottom: 28 },
    h1: { fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 200, letterSpacing: '-0.02em', color: 'white', marginBottom: 8, lineHeight: 1.2 },
    subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.45)', marginBottom: 48, lineHeight: 1.6 },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginBottom: 48 },
    contactCard: { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(139,92,246,0.14)', borderRadius: 16, padding: '28px 24px' },
    cardTitle: { fontSize: 13, fontWeight: 700, color: '#8B5CF6', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 },
    email: { fontSize: 18, fontWeight: 500, color: 'white', textDecoration: 'none', display: 'block', marginBottom: 8 },
    p: { fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.65, margin: 0 },
    sectionTitle: { fontSize: 20, fontWeight: 300, color: 'white', marginBottom: 20, letterSpacing: '-0.01em' },
    faqItem: { borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: 0 },
    faqQ: { width: '100%', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 0', gap: 16, textAlign: 'left' },
    faqQText: { fontSize: 15, fontWeight: 500, color: 'rgba(255,255,255,0.82)', lineHeight: 1.5 },
    faqA: { fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.75, paddingBottom: 20, margin: 0 },
    footer: { marginTop: 56, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 24, flexWrap: 'wrap' },
    footerLink: { fontSize: 13, color: 'rgba(255,255,255,0.35)', textDecoration: 'none' },
};

function FaqItem({ q, a }) {
    const [open, setOpen] = useState(false);
    return (
        <div style={S.faqItem}>
            <button style={S.faqQ} onClick={() => setOpen(!open)}>
                <span style={S.faqQText}>{q}</span>
                {open
                    ? <ChevronUp size={16} style={{ color: '#8B5CF6', flexShrink: 0 }} />
                    : <ChevronDown size={16} style={{ color: 'rgba(255,255,255,0.3)', flexShrink: 0 }} />
                }
            </button>
            {open && <p style={S.faqA}>{a}</p>}
        </div>
    );
}

export default function Contact() {
    return (
        <div style={S.page}>
            <div style={S.inner}>
                <div style={S.badge}><Mail size={13} /> Support</div>
                <h1 style={S.h1}>Contact & Support</h1>
                <p style={S.subtitle}>We're here to help. Most questions are answered below — for anything else, email us directly.</p>

                <div style={S.grid}>
                    <div style={S.contactCard}>
                        <div style={S.cardTitle}><Mail size={11} style={{ display: 'inline', marginRight: 6 }} />Email Support</div>
                        <a href="mailto:support@untangled.app" style={S.email}>support@untangled.app</a>
                        <p style={S.p}>We respond to all enquiries within 1–2 business days.</p>
                    </div>
                    <div style={S.contactCard}>
                        <div style={S.cardTitle}><Clock size={11} style={{ display: 'inline', marginRight: 6 }} />Response Time</div>
                        <div style={{ fontSize: 18, fontWeight: 500, color: 'white', marginBottom: 8 }}>1–2 Business Days</div>
                        <p style={S.p}>Mon–Fri. We aim to respond to all emails within one business day.</p>
                    </div>
                </div>

                <h2 style={S.sectionTitle}>Frequently Asked Questions</h2>
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(139,92,246,0.12)', borderRadius: 16, padding: '0 24px', marginBottom: 48 }}>
                    {FAQS.map((faq, i) => <FaqItem key={i} q={faq.q} a={faq.a} />)}
                </div>

                <div style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.18)', borderRadius: 14, padding: '24px 28px', textAlign: 'center' }}>
                    <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', marginBottom: 4 }}>Didn't find your answer?</div>
                    <a href="mailto:support@untangled.app" style={{ fontSize: 17, fontWeight: 600, color: '#8B5CF6', textDecoration: 'none' }}>support@untangled.app →</a>
                </div>

                <div style={S.footer}>
                    <Link to="/Disclaimer" style={S.footerLink}>Disclaimer</Link>
                    <Link to="/PrivacyPolicy" style={S.footerLink}>Privacy Policy</Link>
                    <Link to="/TermsOfUse" style={S.footerLink}>Terms of Use</Link>
                    <Link to="/" style={S.footerLink}>← Back to App</Link>
                </div>
            </div>
        </div>
    );
}