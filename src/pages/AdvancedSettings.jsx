import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Settings, Bell, Target, Shield, TrendingUp, Plus, X, CheckCircle2, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import SmartAlertSettings from '@/components/smartalerts/SmartAlertSettings';
import GracefulSignIn from '@/components/GracefulSignIn';
import { useAuth } from '@/lib/AuthContext';
import { toast } from 'sonner';

export default function AdvancedSettings() {
    const queryClient = useQueryClient();
    const { logout } = useAuth();
    const [localSettings, setLocalSettings] = useState(null);
    const [newGoal, setNewGoal] = useState('');
    const [upgradeEmail, setUpgradeEmail] = useState('');
    const [upgradeStatus, setUpgradeStatus] = useState(null); // 'success' | 'error' | null
    const [upgrading, setUpgrading] = useState(false);

    const { data: user, isLoading: isLoadingUser } = useQuery({
        queryKey: ['user'],
        queryFn: () => base44.auth.me().catch(() => null),
        retry: false,
    });

    const { data: settings, isLoading } = useQuery({
        queryKey: ['userSettings', user?.email],
        queryFn: async () => {
            const results = await base44.entities.UserSettings.filter({ user_email: user.email });
            return results[0] || null;
        },
        enabled: !!user?.email
    });

    const { data: progress } = useQuery({
        queryKey: ['userProgress', user?.email],
        queryFn: async () => {
            const results = await base44.entities.UserProgress.filter({ user_email: user.email });
            return results[0] || null;
        },
        enabled: !!user?.email
    });

    useEffect(() => {
        if (settings) {
            setLocalSettings(settings);
        } else if (user && !isLoading) {
            setLocalSettings({
                user_email: user.email,
                risk_profile: 'moderate',
                volatility_threshold: 5,
                notifications_enabled: true,
                notify_market_changes: true,
                notify_new_content: true,
                notify_learning_reminders: false,
                personalization_enabled: true,
                track_interactions: true,
                learning_goals: [],
                weekly_learning_target: 3
            });
        }
    }, [settings, user, isLoading]);

    const saveMutation = useMutation({
        mutationFn: async (data) => {
            if (settings?.id) {
                return await base44.entities.UserSettings.update(settings.id, data);
            } else {
                return await base44.entities.UserSettings.create(data);
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['userSettings'] });
            toast.success('Settings saved successfully');
        }
    });

    const handleSave = () => {
        if (localSettings) {
            saveMutation.mutate(localSettings);
        }
    };

    const handleUpgradeUser = async () => {
        if (!upgradeEmail.trim()) return;
        setUpgrading(true);
        setUpgradeStatus(null);
        const results = await base44.entities.User.filter({ email: upgradeEmail.trim() });
        if (!results || results.length === 0) {
            setUpgradeStatus('error');
            setUpgrading(false);
            return;
        }
        await base44.entities.User.update(results[0].id, { subscription_tier: 'pro' });
        setUpgradeStatus('success');
        setUpgrading(false);
        setUpgradeEmail('');
    };

    const addGoal = () => {
        if (newGoal.trim() && localSettings) {
            setLocalSettings({
                ...localSettings,
                learning_goals: [...(localSettings.learning_goals || []), newGoal.trim()]
            });
            setNewGoal('');
        }
    };

    const removeGoal = (index) => {
        if (localSettings) {
            setLocalSettings({
                ...localSettings,
                learning_goals: localSettings.learning_goals.filter((_, i) => i !== index)
            });
        }
    };

    if (!isLoadingUser && !user) {
        return <GracefulSignIn message="Sign in to access your settings" />;
    }

    if (isLoading || !localSettings) {
        return (
            <div className="min-h-screen bg-cosmic-navy p-6 flex items-center justify-center">
                <div className="text-muted">Loading settings...</div>
            </div>
        );
    }

    const completedPillars = [
        progress?.pillar_1_completed,
        progress?.pillar_2_completed,
        progress?.pillar_3_completed,
        progress?.pillar_4_completed,
        progress?.pillar_5_completed
    ].filter(Boolean).length;

    const progressPercentage = (completedPillars / 5) * 100;

    return (
        <div className="min-h-screen bg-cosmic-navy p-6">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <Settings className="h-6 w-6 text-golden" />
                        <h1 className="text-2xl font-light text-light">Advanced Settings</h1>
                    </div>

                    <div className="space-y-6">
                        {/* Risk Profile */}
                        <Card className="bg-cosmic-navy-light border-cosmic p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <Shield className="h-5 w-5 text-golden" />
                                <h2 className="text-lg font-medium text-light">Risk Profile</h2>
                            </div>
                            <p className="text-sm text-muted mb-6">
                                Customize how Market Orientation and Volatility Mode interpret your risk tolerance
                            </p>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm text-light mb-3 block">Risk Level</label>
                                    <div className="grid grid-cols-3 gap-3">
                                        {['conservative', 'moderate', 'advanced'].map(level => (
                                            <button
                                                key={level}
                                                onClick={() => setLocalSettings({ ...localSettings, risk_profile: level })}
                                                className={`p-3 rounded-lg border transition-all ${
                                                    localSettings.risk_profile === level
                                                        ? 'border-golden bg-golden/10 text-light'
                                                        : 'border-cosmic bg-cosmic-navy-lighter text-muted hover:border-golden/50'
                                                }`}
                                            >
                                                <div className="text-sm font-medium capitalize">{level}</div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <div className="flex justify-between items-center mb-3">
                                        <label className="text-sm text-light">Volatility Alert Threshold</label>
                                        <span className="text-sm text-golden">{localSettings.volatility_threshold}%</span>
                                    </div>
                                    <Slider
                                        value={[localSettings.volatility_threshold]}
                                        onValueChange={([value]) => setLocalSettings({ ...localSettings, volatility_threshold: value })}
                                        min={1}
                                        max={20}
                                        step={1}
                                        className="w-full"
                                    />
                                    <p className="text-xs text-muted mt-2">
                                        Alert when market moves by this percentage or more
                                    </p>
                                </div>
                            </div>
                        </Card>

                        {/* Notifications */}
                        <Card className="bg-cosmic-navy-light border-cosmic p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <Bell className="h-5 w-5 text-golden" />
                                <h2 className="text-lg font-medium text-light">Notifications</h2>
                            </div>
                            <p className="text-sm text-muted mb-6">
                                Control when and how you receive updates
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-sm text-light">Enable All Notifications</div>
                                        <div className="text-xs text-muted">Master toggle for all alerts</div>
                                    </div>
                                    <Switch
                                        checked={localSettings.notifications_enabled}
                                        onCheckedChange={(checked) => setLocalSettings({ ...localSettings, notifications_enabled: checked })}
                                    />
                                </div>

                                <div className="h-px bg-cosmic" />

                                <div className="flex items-center justify-between opacity-100">
                                    <div>
                                        <div className="text-sm text-light">Market Changes</div>
                                        <div className="text-xs text-muted">Significant volatility or movement</div>
                                    </div>
                                    <Switch
                                        checked={localSettings.notify_market_changes}
                                        onCheckedChange={(checked) => setLocalSettings({ ...localSettings, notify_market_changes: checked })}
                                        disabled={!localSettings.notifications_enabled}
                                    />
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-sm text-light">New Content</div>
                                        <div className="text-xs text-muted">New lessons or resources added</div>
                                    </div>
                                    <Switch
                                        checked={localSettings.notify_new_content}
                                        onCheckedChange={(checked) => setLocalSettings({ ...localSettings, notify_new_content: checked })}
                                        disabled={!localSettings.notifications_enabled}
                                    />
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-sm text-light">Learning Reminders</div>
                                        <div className="text-xs text-muted">Periodic nudges to continue learning</div>
                                    </div>
                                    <Switch
                                        checked={localSettings.notify_learning_reminders}
                                        onCheckedChange={(checked) => setLocalSettings({ ...localSettings, notify_learning_reminders: checked })}
                                        disabled={!localSettings.notifications_enabled}
                                    />
                                </div>
                            </div>
                        </Card>

                        {/* Smart Alerts */}
                        <Card className="bg-cosmic-navy-light border-cosmic p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <Bell className="h-5 w-5 text-golden" />
                                <h2 className="text-lg font-medium text-light">Smart Alerts</h2>
                            </div>
                            <SmartAlertSettings userEmail={user?.email} />
                        </Card>

                        {/* Personalization */}
                        <Card className="bg-cosmic-navy-light border-cosmic p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <Target className="h-5 w-5 text-golden" />
                                <h2 className="text-lg font-medium text-light">Personalization</h2>
                            </div>
                            <p className="text-sm text-muted mb-6">
                                Manage how we tailor your experience
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-sm text-light">Enable Personalization</div>
                                        <div className="text-xs text-muted">Customize content based on your activity</div>
                                    </div>
                                    <Switch
                                        checked={localSettings.personalization_enabled}
                                        onCheckedChange={(checked) => setLocalSettings({ ...localSettings, personalization_enabled: checked })}
                                    />
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-sm text-light">Track Interactions</div>
                                        <div className="text-xs text-muted">Analyze usage for better recommendations</div>
                                    </div>
                                    <Switch
                                        checked={localSettings.track_interactions}
                                        onCheckedChange={(checked) => setLocalSettings({ ...localSettings, track_interactions: checked })}
                                        disabled={!localSettings.personalization_enabled}
                                    />
                                </div>
                            </div>
                        </Card>

                        {/* Learning Goals */}
                        <Card className="bg-cosmic-navy-light border-cosmic p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <TrendingUp className="h-5 w-5 text-golden" />
                                <h2 className="text-lg font-medium text-light">Learning Goals & Progress</h2>
                            </div>

                            {/* Visual Progress */}
                            <div className="mb-6">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm text-light">Overall Progress</span>
                                    <span className="text-sm text-golden">{completedPillars}/5 Pillars</span>
                                </div>
                                <div className="h-2 bg-cosmic-navy-lighter rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progressPercentage}%` }}
                                        className="h-full bg-golden"
                                    />
                                </div>
                            </div>

                            <div className="mb-6">
                                <div className="flex justify-between items-center mb-3">
                                    <label className="text-sm text-light">Weekly Learning Target</label>
                                    <span className="text-sm text-golden">{localSettings.weekly_learning_target} lessons/week</span>
                                </div>
                                <Slider
                                    value={[localSettings.weekly_learning_target]}
                                    onValueChange={([value]) => setLocalSettings({ ...localSettings, weekly_learning_target: value })}
                                    min={1}
                                    max={10}
                                    step={1}
                                    className="w-full"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-light mb-3 block">Personal Learning Goals</label>
                                <div className="space-y-2 mb-3">
                                    {localSettings.learning_goals?.map((goal, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center justify-between p-3 rounded-lg bg-cosmic-navy-lighter border border-cosmic"
                                        >
                                            <div className="flex items-center gap-2">
                                                <CheckCircle2 className="h-4 w-4 text-golden" />
                                                <span className="text-sm text-light">{goal}</span>
                                            </div>
                                            <button
                                                onClick={() => removeGoal(idx)}
                                                className="text-muted hover:text-red-400 transition-colors"
                                            >
                                                <X className="h-4 w-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex gap-2">
                                    <Input
                                        value={newGoal}
                                        onChange={(e) => setNewGoal(e.target.value)}
                                        placeholder="Add a new learning goal..."
                                        className="bg-cosmic-navy-lighter border-cosmic text-light"
                                        onKeyPress={(e) => e.key === 'Enter' && addGoal()}
                                    />
                                    <Button
                                        onClick={addGoal}
                                        size="icon"
                                        className="bg-golden hover:bg-golden-dark text-cosmic-navy flex-shrink-0"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </Card>

                        {/* Admin: Upgrade User */}
                        {user?.role === 'admin' && (
                            <Card className="bg-cosmic-navy-light border-cosmic p-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <UserCheck className="h-5 w-5 text-golden" />
                                    <h2 className="text-lg font-medium text-light">Admin: Upgrade User to Pro</h2>
                                </div>
                                <p className="text-sm text-muted mb-4">
                                    Manually upgrade a user's subscription to Pro. Enter their email address.
                                </p>
                                <div className="flex gap-2 mb-3">
                                    <Input
                                        value={upgradeEmail}
                                        onChange={(e) => { setUpgradeEmail(e.target.value); setUpgradeStatus(null); }}
                                        placeholder="user@example.com"
                                        className="bg-cosmic-navy-lighter border-cosmic text-light"
                                        onKeyPress={(e) => e.key === 'Enter' && handleUpgradeUser()}
                                    />
                                    <Button
                                        onClick={handleUpgradeUser}
                                        disabled={upgrading || !upgradeEmail.trim()}
                                        className="bg-golden hover:bg-golden-dark text-cosmic-navy flex-shrink-0"
                                    >
                                        {upgrading ? 'Upgrading...' : 'Upgrade to Pro'}
                                    </Button>
                                </div>
                                {upgradeStatus === 'success' && (
                                    <div className="flex items-center gap-2 text-sm text-green-400">
                                        <CheckCircle2 className="h-4 w-4" /> User successfully upgraded to Pro.
                                    </div>
                                )}
                                {upgradeStatus === 'error' && (
                                    <div className="text-sm text-red-400">No user found with that email address.</div>
                                )}
                            </Card>
                        )}

                        {/* Save Button */}
                        <div className="flex justify-end">
                            <Button
                                onClick={handleSave}
                                disabled={saveMutation.isPending}
                                className="bg-golden hover:bg-golden-dark text-cosmic-navy"
                            >
                                {saveMutation.isPending ? 'Saving...' : 'Save Settings'}
                            </Button>
                        </div>

                        {/* Logout */}
                        <div style={{ borderTop: '1px solid rgba(140,90,255,0.1)', paddingTop: 24, marginTop: 12 }}>
                            <div className="flex items-center justify-between mb-2">
                                <div>
                                    <p style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', margin: 0 }}>
                                        Signed in as <span style={{ color: '#8C5AFF' }}>{user?.email}</span>
                                    </p>
                                    <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', margin: '2px 0 0' }}>
                                        Subscription: <span style={{ color: user?.subscription_tier === 'pro' ? '#f2b84b' : 'rgba(255,255,255,0.4)' }}>
                                            {user?.subscription_tier === 'pro' ? '★ Pro' : 'Free'}
                                        </span>
                                    </p>
                                </div>
                                <Button
                                    variant="outline"
                                    onClick={() => logout()}
                                    className="border-red-500/40 text-red-400 hover:bg-red-500/10 hover:text-red-300 text-sm"
                                >
                                    Log Out
                                </Button>
                            </div>
                        </div>

                        {/* Legal Footer */}
                        <div style={{ borderTop: '1px solid rgba(140,90,255,0.1)', paddingTop: 28, marginTop: 12 }}>
                            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.28)', lineHeight: 1.65, marginBottom: 14 }}>
                                Untangled is an educational platform. Nothing on this platform constitutes financial, investment, legal, or tax advice. All content is for informational purposes only. Cryptocurrency involves substantial risk of loss.
                            </p>
                            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                                {[
                                    { label: 'Disclaimer', to: '/Disclaimer' },
                                    { label: 'Privacy Policy', to: '/PrivacyPolicy' },
                                    { label: 'Terms of Use', to: '/TermsOfUse' },
                                    { label: 'Contact & Support', to: '/Contact' },
                                ].map(l => (
                                    <Link key={l.to} to={l.to} style={{ fontSize: 12, color: 'rgba(140,90,255,0.55)', textDecoration: 'none' }}
                                        onMouseEnter={e => e.currentTarget.style.color = '#8C5AFF'}
                                        onMouseLeave={e => e.currentTarget.style.color = 'rgba(140,90,255,0.55)'}
                                    >{l.label}</Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}