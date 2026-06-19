import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, CheckCheck, TrendingUp, BarChart2, ShieldCheck, BookOpen, Activity } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

// Extract asset name from asset-specific alert titles like "XRP → Wave 3 Update"
function extractAssetName(title = '') {
    const match = title.match(/^(.+?)\s*→/);
    return match ? match[1].trim() : null;
}

// Build the link for an alert — asset alerts deep-link into the profit plan
function getAlertLink(alert) {
    const assetName = extractAssetName(alert.title);
    if (assetName && (alert.category === 'market_orientation' || alert.category === 'calm_room')) {
        return `${createPageUrl('ProDashboard')}?asset=${encodeURIComponent(assetName)}`;
    }
    const page = { profit_plan: 'ProDashboard', calm_room: 'ProDashboard', weekly_brief: 'Resources' }[alert.category] || 'ProDashboard';
    return createPageUrl(page);
}

function getAlertActionLabel(alert) {
    const assetName = extractAssetName(alert.title);
    if (assetName) return `View ${assetName} Plan →`;
    if (alert.category === 'profit_plan') return 'Review Profit Plan →';
    return 'View →';
}

const CATEGORY_ICONS = {
    market_orientation: Activity,
    profit_plan: TrendingUp,
    calm_room: ShieldCheck,
    weekly_brief: BookOpen,
};

const CATEGORY_COLORS = {
    market_orientation: 'text-blue-400',
    profit_plan: 'text-green-400',
    calm_room: 'text-yellow-400',
    weekly_brief: 'text-purple-400',
};

const CATEGORY_BG = {
    market_orientation: 'bg-blue-950/20 border-blue-500/20',
    profit_plan: 'bg-green-950/20 border-green-500/20',
    calm_room: 'bg-yellow-950/20 border-yellow-500/20',
    weekly_brief: 'bg-purple-950/20 border-purple-500/20',
};

const CATEGORY_LINKS = {
    market_orientation: 'ProDashboard',
    profit_plan: 'ProDashboard',
    calm_room: 'ProDashboard',
    weekly_brief: 'Resources',
};

export default function SmartAlerts({ userEmail }) {
    const [open, setOpen] = useState(false);
    const queryClient = useQueryClient();

    const { data: alerts = [] } = useQuery({
        queryKey: ['smartAlerts', userEmail],
        queryFn: () => base44.entities.SmartAlert.filter({ user_email: userEmail, dismissed: false }),
        enabled: !!userEmail,
        refetchInterval: 60000,
    });

    const { data: settings } = useQuery({
        queryKey: ['smartAlertSettings', userEmail],
        queryFn: async () => {
            const results = await base44.entities.SmartAlertSettings.filter({ user_email: userEmail });
            return results[0] || null;
        },
        enabled: !!userEmail,
    });

    const markReadMutation = useMutation({
        mutationFn: (id) => base44.entities.SmartAlert.update(id, { read: true }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['smartAlerts', userEmail] }),
    });

    const dismissMutation = useMutation({
        mutationFn: (id) => base44.entities.SmartAlert.update(id, { dismissed: true }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['smartAlerts', userEmail] }),
    });

    const markAllReadMutation = useMutation({
        mutationFn: async () => {
            const unread = alerts.filter(a => !a.read);
            await Promise.all(unread.map(a => base44.entities.SmartAlert.update(a.id, { read: true })));
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['smartAlerts', userEmail] }),
    });

    // Filter by user settings
    const visibleAlerts = alerts.filter(alert => {
        if (!settings) return true;
        if (alert.category === 'market_orientation' && settings.market_orientation_enabled === false) return false;
        if (alert.category === 'profit_plan' && settings.profit_plan_enabled === false) return false;
        if (alert.category === 'calm_room' && settings.calm_room_enabled === false) return false;
        if (alert.category === 'weekly_brief' && settings.weekly_brief_enabled === false) return false;
        return true;
    });

    const unreadCount = visibleAlerts.filter(a => !a.read).length;

    const handleOpen = () => {
        setOpen(prev => !prev);
        // Mark all as read when opening
        if (!open && unreadCount > 0) {
            markAllReadMutation.mutate();
        }
    };

    return (
        <div className="relative">
            {/* Bell button */}
            <button
                onClick={handleOpen}
                className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-cosmic-navy-lighter border border-cosmic hover:border-golden/40 transition-colors"
            >
                <Bell className="h-4 w-4 text-muted" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-golden text-cosmic-navy text-[10px] font-bold flex items-center justify-center">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>

            {/* Dropdown panel */}
            <AnimatePresence>
                {open && (
                    <>
                        {/* Backdrop */}
                        <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />

                        <motion.div
                            initial={{ opacity: 0, y: -8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.97 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 top-11 w-80 md:w-96 z-50 rounded-2xl border border-cosmic bg-cosmic-navy-light shadow-2xl overflow-hidden"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between px-4 py-3 border-b border-cosmic">
                                <div className="flex items-center gap-2">
                                    <Bell className="h-4 w-4 text-golden" />
                                    <span className="text-sm font-medium text-light">Smart Alerts</span>
                                    {visibleAlerts.length > 0 && (
                                        <span className="text-xs text-muted">· {visibleAlerts.length}</span>
                                    )}
                                </div>
                                <div className="flex items-center gap-2">
                                    {unreadCount > 0 && (
                                        <button
                                            onClick={() => markAllReadMutation.mutate()}
                                            className="text-xs text-muted hover:text-light flex items-center gap-1 transition-colors"
                                        >
                                            <CheckCheck className="h-3 w-3" />
                                            Mark all read
                                        </button>
                                    )}
                                    <button onClick={() => setOpen(false)} className="text-muted hover:text-light transition-colors">
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Alert list */}
                            <div className="max-h-[420px] overflow-y-auto">
                                {visibleAlerts.length === 0 ? (
                                    <div className="px-4 py-10 text-center">
                                        <Bell className="h-8 w-8 text-muted/40 mx-auto mb-3" />
                                        <p className="text-sm text-muted">No alerts right now.</p>
                                        <p className="text-xs text-muted/60 mt-1">You'll be notified when meaningful context changes.</p>
                                    </div>
                                ) : (
                                    <div className="divide-y divide-white/5">
                                        {visibleAlerts.map((alert) => {
                                            const Icon = CATEGORY_ICONS[alert.category] || BarChart2;
                                            const color = CATEGORY_COLORS[alert.category] || 'text-muted';
                                            const bg = CATEGORY_BG[alert.category] || 'bg-cosmic-navy border-cosmic';
                                            const alertLink = getAlertLink(alert);
                                            const actionLabel = getAlertActionLabel(alert);
                                            return (
                                                <div
                                                    key={alert.id}
                                                    className={`relative px-4 py-3 ${!alert.read ? 'bg-white/[0.02]' : ''}`}
                                                >
                                                    {!alert.read && (
                                                        <div className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-golden" />
                                                    )}
                                                    <div className={`rounded-xl border p-3 ${bg}`}>
                                                        <div className="flex items-start justify-between gap-2 mb-1.5">
                                                            <div className="flex items-center gap-2">
                                                                <Icon className={`h-3.5 w-3.5 flex-shrink-0 ${color}`} />
                                                                <span className={`text-xs font-medium ${color}`}>{alert.title}</span>
                                                            </div>
                                                            <button
                                                                onClick={() => dismissMutation.mutate(alert.id)}
                                                                className="text-muted/50 hover:text-muted transition-colors flex-shrink-0"
                                                            >
                                                                <X className="h-3 w-3" />
                                                            </button>
                                                        </div>
                                                        <p className="text-xs text-muted leading-relaxed">{alert.message}</p>
                                                        <Link
                                                            to={alertLink}
                                                            onClick={() => { setOpen(false); markReadMutation.mutate(alert.id); }}
                                                            className={`inline-block mt-2 text-xs font-medium ${color} hover:opacity-80 transition-opacity`}
                                                        >
                                                            {actionLabel}
                                                        </Link>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="px-4 py-2.5 border-t border-cosmic">
                                <Link
                                    to={createPageUrl('AdvancedSettings')}
                                    onClick={() => setOpen(false)}
                                    className="text-xs text-muted hover:text-golden transition-colors"
                                >
                                    Manage alert settings →
                                </Link>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}