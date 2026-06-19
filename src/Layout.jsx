import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Settings, X, Cog, Shield, Eye, BookOpen } from 'lucide-react';
import { cn } from "@/lib/utils";
import SmartAlerts from '@/components/smartalerts/SmartAlerts';
import AssistantPanel from '@/components/AssistantPanel';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

// Group 1 — core navigation
const NAV_PRIMARY = [
    { name: 'Home',    page: 'ProDashboard', hash: '#dashboard' },
    { name: 'Act',     page: 'ProDashboard', hash: '#execute'   },
    { name: 'Review',  page: 'ProDashboard', hash: '#review'    },
    { name: 'Tracker', page: 'Tracker',      hash: '', soon: true },
];

// Group 2 — learning & reflection cluster
const NAV_LEARN = [
    { name: 'Learn',   page: 'ProDashboard', hash: '#learn'     },
    { name: 'Ask',     page: 'ProDashboard', hash: '#ask'       },
    { name: 'Tools',   page: 'Tools',        hash: ''           },
    { name: 'Journal', page: 'ProDashboard', hash: '#review', journalScroll: true },
];

export default function Layout({ children, currentPageName }) {
    const [assistantOpen, setAssistantOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try { return await base44.auth.me(); } catch { return null; }
        }
    });

    // Determine active tab from URL hash or page
    const activeHash = location.hash || '#dashboard';
    const VALID_HASHES = ['#dashboard','#learn','#execute','#review','#watchlist','#ask'];
    const isProPage = currentPageName === 'ProDashboard';

    const handleTabClick = (tab) => {
        if (!user) {
            if (tab.name === 'Tools') {
                navigate('/Tools');
                return;
            }
            if (tab.name === 'Learn') {
                navigate('/Learn');
                return;
            }
            if (tab.name === 'Ask') {
                navigate('/Assistant');
                return;
            }
            if (tab.name === 'Tracker') {
                navigate('/Tracker');
                return;
            }
            navigate(tab.name === 'Home' ? '/' : '/login');
            return;
        }
        navigate(createPageUrl(tab.page) + (tab.hash || ''));
        if (tab.journalScroll) {
            // Let the page render, then scroll to the notes/journal section
            setTimeout(() => {
                const el = document.getElementById('journal-section') || document.getElementById('notes-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        }
    };

    const handleResetOnboarding = async () => {
        localStorage.removeItem('pro_onboarding_seen');
        if (user?.email) {
            try {
                const results = await base44.entities.UserProgress.filter({ user_email: user.email });
                if (results.length > 0) {
                    await base44.entities.UserProgress.update(results[0].id, {
                        onboarding_completed: false,
                        learnhub_onboarding_seen: false
                    });
                }
            } catch {}
        }
        window.location.reload();
    };

    const showTopBar = currentPageName !== 'Home';

    return (
        <div
            className="min-h-screen"
            style={{ background: '#070816', paddingBottom: 0 }}
        >
            <style>{`
                :root {
                    --cosmic-navy: #070816;
                    --cosmic-navy-light: #0A0B1D;
                    --cosmic-navy-lighter: #10122A;
                    --golden: #f2b84b;
                    --golden-dark: #d4a03a;
                    --golden-light: #f5c766;
                    --text-muted: #8b92a7;
                    --text-light: #c5cad9;
                    --u-purple: #8C5AFF;
                    --u-border: rgba(140,90,255,0.18);
                }

                .bg-cosmic-navy { background-color: var(--cosmic-navy); }
                .bg-cosmic-navy-light { background-color: var(--cosmic-navy-light); }
                .bg-cosmic-navy-lighter { background-color: var(--cosmic-navy-lighter); }
                .bg-golden { background-color: var(--golden); }

                .text-golden { color: var(--golden); }
                .text-golden-light { color: var(--golden-light); }
                .text-muted { color: var(--text-muted); }
                .text-light { color: var(--text-light); }

                .border-cosmic { border-color: rgba(140,90,255,0.14); }
                .border-golden { border-color: var(--golden); }

                .hover\\:bg-cosmic-navy-light:hover { background-color: var(--cosmic-navy-light); }
                .hover\\:bg-golden-dark:hover { background-color: var(--golden-dark); }
                .hover\\:text-golden:hover { color: var(--golden); }
                .hover\\:border-golden:hover { border-color: var(--golden); }

                /* Subtle ambient glow fixed behind everything */
                .u-ambient {
                    position: fixed;
                    pointer-events: none;
                    z-index: 0;
                    border-radius: 50%;
                    filter: blur(80px);
                }
            `}</style>

            {/* Ambient purple glows — very subtle, non-distracting */}
            <div className="u-ambient" style={{ width: 600, height: 600, top: '-15%', left: '-10%', background: 'radial-gradient(circle, rgba(100,60,220,0.07) 0%, transparent 70%)' }}/>
            <div className="u-ambient" style={{ width: 500, height: 500, bottom: '-10%', right: '-8%', background: 'radial-gradient(circle, rgba(80,40,200,0.05) 0%, transparent 70%)' }}/>

            {/* ── Unified Top Bar ── */}
            {showTopBar && (
                <header
                    className="fixed top-0 left-0 right-0 z-50"
                    style={{
                        background: 'rgba(7,8,22,0.82)',
                        backdropFilter: 'blur(18px)',
                        WebkitBackdropFilter: 'blur(18px)',
                        borderBottom: '1px solid rgba(140,90,255,0.12)',
                    }}
                >
                    <div className="max-w-5xl mx-auto px-4 h-14 flex items-center gap-3">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 flex-shrink-0 mr-2">
                            <div style={{ width: 28, height: 28, borderRadius: '0.6rem', background: 'linear-gradient(135deg, #8C5AFF, #5a2fd4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 14px rgba(140,90,255,0.35)' }}>
                                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'white' }}>U</span>
                            </div>
                        </Link>

                        {/* Main Tabs — two grouped clusters */}
                        <nav className="flex flex-1 items-center" style={{ overflowX: 'auto', scrollbarWidth: 'none', gap: 0 }}>
                            {/* Group 1: Core */}
                            <div className="flex items-center gap-1">
                                {NAV_PRIMARY.map((tab) => {
                                    const isActive = tab.hash
                                        ? isProPage && activeHash === tab.hash
                                        : currentPageName === tab.page;
                                    return (
                                        <button
                                            key={tab.name}
                                            aria-label={tab.soon ? `${tab.name} coming soon` : tab.name}
                                            onClick={() => handleTabClick(tab)}
                                            style={{
                                                padding: '0.35rem 0.65rem',
                                                borderRadius: '0.6rem',
                                                fontSize: '0.8rem',
                                                fontWeight: isActive ? 600 : 400,
                                                color: isActive ? 'white' : 'rgba(255,255,255,0.42)',
                                                background: isActive ? 'rgba(140,90,255,0.18)' : 'transparent',
                                                border: isActive ? '1px solid rgba(140,90,255,0.3)' : '1px solid transparent',
                                                boxShadow: isActive ? '0 0 14px rgba(140,90,255,0.14)' : 'none',
                                                cursor: 'pointer',
                                                transition: 'all 0.18s ease',
                                                whiteSpace: 'nowrap',
                                                textAlign: 'center',
                                                letterSpacing: '0.01em',
                                            }}
                                        >
                                            {tab.name}
                                            {tab.soon && (
                                                <span style={{ marginLeft: '3px', fontSize: '0.52rem', fontWeight: 700, color: '#f59e0b', background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 999, padding: '0.08rem 0.35rem', letterSpacing: '0.04em' }}>Soon</span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Divider */}
                            <div style={{ width: 1, height: 18, background: 'rgba(140,90,255,0.22)', margin: '0 0.5rem', flexShrink: 0 }} />

                            {/* Group 2: Learn & Reflect cluster */}
                            <div className="flex items-center gap-1" style={{ background: 'rgba(140,90,255,0.06)', borderRadius: '0.75rem', padding: '0.2rem', border: '1px solid rgba(140,90,255,0.12)' }}>
                                {NAV_LEARN.map((tab) => {
                                    const isActive = isProPage && activeHash === tab.hash && tab.hash !== '' && !tab.journalScroll;
                                    const active = tab.hash
                                        ? isProPage && activeHash === tab.hash && !tab.journalScroll
                                        : currentPageName === tab.page;
                                    return (
                                        <button
                                            key={tab.name}
                                            aria-label={tab.name}
                                            onClick={() => handleTabClick(tab)}
                                            style={{
                                                padding: '0.3rem 0.6rem',
                                                borderRadius: '0.55rem',
                                                fontSize: '0.78rem',
                                                fontWeight: active ? 600 : 400,
                                                color: active ? '#c4b5fd' : 'rgba(255,255,255,0.38)',
                                                background: active ? 'rgba(140,90,255,0.22)' : 'transparent',
                                                border: active ? '1px solid rgba(140,90,255,0.35)' : '1px solid transparent',
                                                boxShadow: active ? '0 0 10px rgba(140,90,255,0.18)' : 'none',
                                                cursor: 'pointer',
                                                transition: 'all 0.18s ease',
                                                whiteSpace: 'nowrap',
                                                textAlign: 'center',
                                                letterSpacing: '0.01em',
                                            }}
                                        >
                                            {tab.name}
                                        </button>
                                    );
                                })}
                            </div>
                        </nav>

                        {/* Secondary Actions */}
                        <div className="flex items-center gap-1 flex-shrink-0 ml-1">
                            <button
                                onClick={() => setAssistantOpen(true)}
                                style={{ width: 34, height: 34, borderRadius: '0.55rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.42)', transition: 'all 0.15s' }}
                                onMouseEnter={e => { e.currentTarget.style.color = '#8C5AFF'; e.currentTarget.style.background = 'rgba(140,90,255,0.1)'; }}
                                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.42)'; e.currentTarget.style.background = 'transparent'; }}
                                title="Assistant"
                            >
                                <Bot size={17} />
                            </button>

                            {user && (
                                <div style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <SmartAlerts userEmail={user.email} />
                                </div>
                            )}

                            {user?.role === 'admin' && (
                                <>
                                    <Link
                                        to="/admin/ops"
                                        style={{ width: 34, height: 34, borderRadius: '0.55rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.42)', transition: 'all 0.15s', textDecoration: 'none' }}
                                        onMouseEnter={e => { e.currentTarget.style.color = '#8C5AFF'; e.currentTarget.style.background = 'rgba(140,90,255,0.1)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.42)'; e.currentTarget.style.background = 'transparent'; }}
                                        title="Operations Center"
                                    >
                                        <Cog size={17} />
                                    </Link>
                                    <Link
                                        to="/admin/qa"
                                        title="QA Monitor"
                                        style={{ width: 34, height: 34, borderRadius: '0.55rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.42)', transition: 'all 0.15s', textDecoration: 'none' }}
                                        onMouseEnter={e => { e.currentTarget.style.color = '#22c55e'; e.currentTarget.style.background = 'rgba(34,197,94,0.1)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.42)'; e.currentTarget.style.background = 'transparent'; }}
                                    >
                                        <Shield size={17} />
                                    </Link>
                                    <Link
                                        to="/admin/codex"
                                        title="Master Codex"
                                        style={{ width: 34, height: 34, borderRadius: '0.55rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.42)', transition: 'all 0.15s', textDecoration: 'none' }}
                                        onMouseEnter={e => { e.currentTarget.style.color = '#f2b84b'; e.currentTarget.style.background = 'rgba(242,184,75,0.1)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.42)'; e.currentTarget.style.background = 'transparent'; }}
                                    >
                                        <BookOpen size={17} />
                                    </Link>
                                    <button
                                        onClick={handleResetOnboarding}
                                        title="Preview as New User (resets onboarding)"
                                        style={{ width: 34, height: 34, borderRadius: '0.55rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.32)', transition: 'all 0.15s' }}
                                        onMouseEnter={e => { e.currentTarget.style.color = '#f59e0b'; e.currentTarget.style.background = 'rgba(245,158,11,0.12)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.32)'; e.currentTarget.style.background = 'transparent'; }}
                                    >
                                        <Eye size={16} />
                                    </button>
                                </>
                            )}
                            {user ? (
                                <Link
                                    to="/AdvancedSettings"
                                    style={{ width: 34, height: 34, borderRadius: '0.55rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.42)', transition: 'all 0.15s', textDecoration: 'none' }}
                                    onMouseEnter={e => { e.currentTarget.style.color = '#8C5AFF'; e.currentTarget.style.background = 'rgba(140,90,255,0.1)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.42)'; e.currentTarget.style.background = 'transparent'; }}
                                    title="Settings"
                                >
                                    <Settings size={17} />
                                </Link>
                            ) : (
                                <button
                                    onClick={() => navigate('/login')}
                                    style={{ width: 34, height: 34, borderRadius: '0.55rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.42)', transition: 'all 0.15s' }}
                                    onMouseEnter={e => { e.currentTarget.style.color = '#8C5AFF'; e.currentTarget.style.background = 'rgba(140,90,255,0.1)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.42)'; e.currentTarget.style.background = 'transparent'; }}
                                    title="Sign in for settings"
                                >
                                    <Settings size={17} />
                                </button>
                            )}
                        </div>
                    </div>
                </header>
            )}

            {/* Content */}
            <div className="relative z-10" style={{ paddingTop: showTopBar ? '56px' : '0' }}>
                {children}
            </div>

            {/* ── Assistant Slide-Over Panel ── */}
            <AnimatePresence>
                {assistantOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            key="backdrop"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 z-[100] bg-black/50"
                            onClick={() => setAssistantOpen(false)}
                        />
                        {/* Panel */}
                        <motion.div
                            key="panel"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
                            className="fixed top-0 right-0 bottom-0 z-[101] w-full max-w-md flex flex-col"
                            style={{ background: '#0A0B1D', borderLeft: '1px solid rgba(140,90,255,0.14)' }}
                        >
                            {/* Panel header */}
                            <div className="flex items-center justify-between px-5 py-4 flex-shrink-0" style={{ borderBottom: '1px solid rgba(140,90,255,0.12)' }}>
                                <div className="flex items-center gap-2">
                                    <Bot size={17} style={{ color: '#8C5AFF' }} />
                                    <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>Assistant</span>
                                </div>
                                <button
                                    onClick={() => setAssistantOpen(false)}
                                    style={{ width: 32, height: 32, borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)' }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(140,90,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
                                >
                                    <X size={15} />
                                </button>
                            </div>
                            {/* Panel body — inline assistant */}
                            <div className="flex-1 overflow-hidden">
                                <AssistantPanel />
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
