import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Activity, TrendingUp, ShieldCheck, BookOpen } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const ALERT_CATEGORIES = [
    {
        key: 'market_orientation_enabled',
        label: 'Market Orientation',
        description: 'Wave changes, confirmation updates, corrective structure reminders.',
        icon: Activity,
        color: 'text-blue-400',
    },
    {
        key: 'profit_plan_enabled',
        label: 'Profit Plan',
        description: 'Suggestions to review your exit strategy based on current market phase.',
        icon: TrendingUp,
        color: 'text-green-400',
    },
    {
        key: 'calm_room_enabled',
        label: 'Calm Room',
        description: 'Volatility alerts that suggest reviewing the Calm Room before acting.',
        icon: ShieldCheck,
        color: 'text-yellow-400',
    },
    {
        key: 'weekly_brief_enabled',
        label: 'Weekly Brief',
        description: 'Notify when a new weekly briefing is available.',
        icon: BookOpen,
        color: 'text-purple-400',
    },
];

export default function SmartAlertSettings({ userEmail }) {
    const queryClient = useQueryClient();

    const { data: settings, isLoading } = useQuery({
        queryKey: ['smartAlertSettings', userEmail],
        queryFn: async () => {
            const results = await base44.entities.SmartAlertSettings.filter({ user_email: userEmail });
            if (results.length === 0) {
                return await base44.entities.SmartAlertSettings.create({
                    user_email: userEmail,
                    market_orientation_enabled: true,
                    profit_plan_enabled: true,
                    calm_room_enabled: true,
                    weekly_brief_enabled: true,
                });
            }
            return results[0];
        },
        enabled: !!userEmail,
    });

    const updateMutation = useMutation({
        mutationFn: ({ key, value }) =>
            base44.entities.SmartAlertSettings.update(settings.id, { [key]: value }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['smartAlertSettings', userEmail] }),
    });

    if (isLoading || !settings) {
        return (
            <div className="animate-pulse space-y-3">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-16 bg-cosmic-navy-lighter rounded-xl" />
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-2">
            <p className="text-xs text-muted mb-4 leading-relaxed">
                Choose which types of context changes you'd like to be notified about. Alerts are calm and informational — never urgent.
            </p>
            {ALERT_CATEGORIES.map(({ key, label, description, icon: Icon, color }) => {
                const enabled = settings[key] !== false;
                return (
                    <div
                        key={key}
                        className={`flex items-center justify-between gap-3 p-4 rounded-xl border transition-all ${
                            enabled ? 'bg-cosmic-navy border-cosmic' : 'bg-cosmic-navy/50 border-cosmic opacity-60'
                        }`}
                    >
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                            <Icon className={`h-4 w-4 mt-0.5 flex-shrink-0 ${enabled ? color : 'text-muted'}`} />
                            <div className="min-w-0">
                                <div className="text-sm font-medium text-light">{label}</div>
                                <div className="text-xs text-muted mt-0.5 leading-relaxed">{description}</div>
                            </div>
                        </div>
                        <button
                            onClick={() => updateMutation.mutate({ key, value: !enabled })}
                            className={`relative flex-shrink-0 w-10 h-5.5 rounded-full transition-colors ${
                                enabled ? 'bg-golden/80' : 'bg-cosmic-navy-lighter'
                            }`}
                            style={{ width: 40, height: 22 }}
                        >
                            <span
                                className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                                    enabled ? 'translate-x-[18px]' : 'translate-x-0'
                                }`}
                            />
                        </button>
                    </div>
                );
            })}
        </div>
    );
}