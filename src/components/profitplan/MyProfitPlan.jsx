import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import ProGate from '@/components/ProGate';
import { AnimatePresence, motion } from 'framer-motion';
import { Target, Plus, ChevronDown, ChevronUp, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AssetCard from './AssetCard';
import AssetPlanDetail from './AssetPlanDetail';
import ProfitPlanForm from './ProfitPlanForm';

// Wave values — mirror MarketOrientation's current evaluation
const CURRENT_WAVE = 2;
const IS_CONFIRMED = true;

export default function MyProfitPlan() {
    const [expanded, setExpanded] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingPlan, setEditingPlan] = useState(null);
    const [openPlan, setOpenPlan] = useState(null);
    const queryClient = useQueryClient();

    // Read ?asset= query param to deep-link into a specific asset
    const urlParams = new URLSearchParams(window.location.search);
    const deepLinkAsset = urlParams.get('asset');

    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: () => base44.auth.me()
    });

    const { data: plans = [], isLoading } = useQuery({
        queryKey: ['profitPlans', user?.email],
        queryFn: () => base44.entities.ProfitPlan.filter({ user_email: user.email }, '-created_date'),
        enabled: !!user
    });

    // Auto-open asset from deep link (e.g. alert tap)
    useEffect(() => {
        if (!deepLinkAsset || !plans.length || openPlan) return;
        const match = plans.find(p => p.asset_name?.toLowerCase() === deepLinkAsset.toLowerCase());
        if (match) {
            setExpanded(true);
            setOpenPlan(match);
        }
        // If no match, just expand to show the list with empty-state message handled below
        setExpanded(true);
    }, [deepLinkAsset, plans]);

    const createMutation = useMutation({
        mutationFn: (data) => base44.entities.ProfitPlan.create({ ...data, user_email: user.email }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['profitPlans'] });
            setShowForm(false);
        }
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }) => base44.entities.ProfitPlan.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['profitPlans'] });
            setEditingPlan(null);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => base44.entities.ProfitPlan.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['profitPlans'] });
            // If the deleted plan was open, go back
            if (openPlan && openPlan.id) setOpenPlan(null);
        }
    });

    const handleSaveNew = (data) => createMutation.mutate(data);

    const handleSaveEdit = (data) => {
        updateMutation.mutate({ id: editingPlan.id, data });
    };

    const handleEdit = (plan) => {
        setOpenPlan(null);
        setShowForm(false);
        setEditingPlan(plan);
    };

    const handleOpenPlan = (plan) => {
        setEditingPlan(null);
        setShowForm(false);
        setOpenPlan(plan);
    };

    return (
        <ProGate feature="Profit Planning">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-cosmic-navy-light rounded-2xl border border-cosmic overflow-hidden"
        >
            {/* Header */}
            <button
                onClick={() => setExpanded(!expanded)}
                className="w-full p-4 md:p-6 flex items-center justify-between hover:bg-cosmic-navy-lighter/50 transition-colors"
            >
                <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-golden" />
                    <div className="text-left">
                        <h2 className="text-lg md:text-xl font-medium text-light">My Profit Plan</h2>
                        <p className="text-xs text-muted mt-0.5">
                            {plans.length > 0
                                ? `${plans.length} asset${plans.length > 1 ? 's' : ''} tracked`
                                : 'Pre-plan your exits. Remove emotion from the equation.'}
                        </p>
                    </div>
                </div>
                {expanded ? <ChevronUp className="h-4 w-4 text-muted" /> : <ChevronDown className="h-4 w-4 text-muted" />}
            </button>

            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="px-4 md:px-6 pb-6">

                            {/* --- DETAIL VIEW --- */}
                            {openPlan && !editingPlan && (
                                <AssetPlanDetail
                                    plan={openPlan}
                                    currentWave={CURRENT_WAVE}
                                    isConfirmed={IS_CONFIRMED}
                                    onBack={() => setOpenPlan(null)}
                                />
                            )}

                            {/* --- PORTFOLIO LIST VIEW --- */}
                            {!openPlan && (
                                <div className="space-y-4">
                                    {/* Loading */}
                                    {isLoading && (
                                        <div className="space-y-3">
                                            {[1, 2].map(i => (
                                                <div key={i} className="h-16 bg-cosmic-navy rounded-xl animate-pulse" />
                                            ))}
                                        </div>
                                    )}

                                    {/* Asset list */}
                                    {!isLoading && plans.length > 0 && !editingPlan && !showForm && (
                                        <div className="space-y-2">
                                            {plans.map(plan => (
                                                <AssetCard
                                                    key={plan.id}
                                                    plan={plan}
                                                    onOpen={handleOpenPlan}
                                                    onEdit={handleEdit}
                                                    onDelete={(id) => deleteMutation.mutate(id)}
                                                />
                                            ))}
                                        </div>
                                    )}

                                    {/* Empty state */}
                                    {!isLoading && plans.length === 0 && !showForm && !editingPlan && (
                                        <div className="text-center py-8">
                                            <Target className="h-10 w-10 text-muted mx-auto mb-3" />
                                            <p className="text-sm text-muted mb-1">
                                                {deepLinkAsset ? 'No plan created yet.' : 'No assets tracked yet'}
                                            </p>
                                            <p className="text-xs text-muted mb-4">
                                                {deepLinkAsset
                                                    ? 'Add an asset to begin.'
                                                    : 'Add your first asset to build a structured profit plan'}
                                            </p>
                                        </div>
                                    )}

                                    {/* Edit form */}
                                    <AnimatePresence>
                                        {editingPlan && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 8 }}
                                            >
                                                <div className="bg-cosmic-navy rounded-xl p-4 border border-golden/20">
                                                    <div className="flex items-center justify-between mb-4">
                                                        <h3 className="text-sm font-medium text-light">Edit {editingPlan.asset_name}</h3>
                                                        <button onClick={() => setEditingPlan(null)} className="text-muted hover:text-light">
                                                            <X className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                    <ProfitPlanForm
                                                        initialData={editingPlan}
                                                        onSave={handleSaveEdit}
                                                        saving={updateMutation.isPending}
                                                    />
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Add form */}
                                    <AnimatePresence>
                                        {showForm && !editingPlan && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 8 }}
                                            >
                                                <div className="bg-cosmic-navy rounded-xl p-4 border border-cosmic">
                                                    <div className="flex items-center justify-between mb-4">
                                                        <h3 className="text-sm font-medium text-light">Add Asset</h3>
                                                        <button onClick={() => setShowForm(false)} className="text-muted hover:text-light">
                                                            <X className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                    <ProfitPlanForm onSave={handleSaveNew} saving={createMutation.isPending} />
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Add button */}
                                    {!showForm && !editingPlan && (
                                        <Button
                                            onClick={() => setShowForm(true)}
                                            variant="outline"
                                            className="w-full border-golden/30 text-golden hover:bg-golden hover:text-cosmic-navy"
                                        >
                                            <Plus className="h-4 w-4 mr-2" />
                                            Add Asset
                                        </Button>
                                    )}
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
        </ProGate>
    );
}