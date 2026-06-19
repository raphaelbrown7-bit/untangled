import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { X, BookOpen, MessageCircle, Shield, Calculator } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { PersonalizationEngine } from '@/components/PersonalizationEngine';

export default function VolatilityMode({ onClose }) {
    const [personalizedLessons, setPersonalizedLessons] = useState([]);
    const [recommendedTools, setRecommendedTools] = useState([]);

    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: () => base44.auth.me()
    });

    useEffect(() => {
        const loadPersonalization = async () => {
            if (!user?.email) return;

            try {
                const profile = await PersonalizationEngine.getUserProfile(user.email);
                const riskProfile = PersonalizationEngine.calculateRiskProfile(profile);
                
                // Get personalized lessons
                const lessons = PersonalizationEngine.getPersonalizedVolatilityLessons(riskProfile, profile.progress);
                setPersonalizedLessons(lessons.map(l => ({
                    title: l.title,
                    description: l.description,
                    page: l.page,
                    icon: BookOpen
                })));

                // Get recommended tools
                const tools = PersonalizationEngine.getPersonalizedTools(riskProfile, profile.interactions);
                setRecommendedTools(tools);

                // Track entry to volatility mode
                await PersonalizationEngine.trackInteraction(
                    user.email,
                    'volatility_mode_enter',
                    'volatility_mode',
                    'guidance',
                    { risk_profile: riskProfile }
                );
            } catch (error) {
                console.error('Failed to load personalization:', error);
            }
        };

        loadPersonalization();
    }, [user]);

    const defaultLessons = [
        {
            title: 'Why Markets Move',
            description: 'Understanding volatility without reacting to it',
            page: 'ProPillar2',
            icon: BookOpen
        },
        {
            title: 'Strategic Movement in Uncertainty',
            description: 'How to act without perfect information',
            page: 'ProPillar3',
            icon: Shield
        }
    ];

    const guidedLessons = personalizedLessons.length > 0 ? personalizedLessons : defaultLessons;

    const toolMap = {
        decision: { title: 'Decision Clarity Tool', description: 'Understand your position before acting' },
        risk: { title: 'Risk Exposure Calculator', description: 'Review your exposure and time horizon' },
        compounding: { title: 'Compounding Calculator', description: 'See how time affects long-term growth' },
        emergency: { title: 'Emergency Fund Calculator', description: 'Calculate your safety buffer' }
    };

    const guidedResources = recommendedTools.length > 0
        ? recommendedTools.map(toolId => ({
            title: toolMap[toolId]?.title || 'Financial Tool',
            description: toolMap[toolId]?.description || 'Helpful resource',
            action: 'tool',
            toolId
        }))
        : [
            { title: 'Decision Clarity Tool', description: 'Understand your position before acting', action: 'tool', toolId: 'decision' },
            { title: 'Risk Exposure Calculator', description: 'Review your exposure and time horizon', action: 'tool', toolId: 'risk' }
        ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-cosmic-navy/95 backdrop-blur-sm z-50 overflow-y-auto"
        >
            <div className="min-h-screen px-6 py-12">
                <div className="max-w-3xl mx-auto">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h1 className="text-3xl font-light text-light mb-2">Volatility Mode</h1>
                            <p className="text-muted">Clear guidance when markets feel overwhelming</p>
                        </div>
                        <Button
                            onClick={onClose}
                            variant="ghost"
                            size="icon"
                            className="text-muted hover:text-light"
                        >
                            <X className="h-6 w-6" />
                        </Button>
                    </div>

                    {/* Primary Message */}
                    <div className="bg-cosmic-navy-light rounded-2xl p-6 border border-golden/20 mb-8">
                        <h2 className="text-xl font-medium text-golden mb-3">No immediate action is required.</h2>
                        <p className="text-light leading-relaxed mb-4">
                            Volatility is normal in crypto markets. Your understanding protects you more than quick decisions.
                        </p>
                        <p className="text-muted text-sm">
                            Below are 2-3 focused lessons and tools to help you stay grounded.
                        </p>
                    </div>

                    {/* Guided Lessons */}
                    <div className="mb-8">
                        <h3 className="text-lg font-medium text-light mb-4">Recommended Lessons</h3>
                        <div className="space-y-4">
                            {guidedLessons.map((lesson, idx) => (
                                <Link key={idx} to={createPageUrl(lesson.page)}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="bg-cosmic-navy-light rounded-xl p-5 border border-cosmic hover:border-golden/50 transition-all group"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 rounded-lg bg-cosmic-navy-lighter">
                                                <lesson.icon className="h-5 w-5 text-golden" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-light font-medium mb-1 group-hover:text-golden transition-colors">
                                                    {lesson.title}
                                                </h4>
                                                <p className="text-sm text-muted">{lesson.description}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Guided Resources */}
                    <div className="mb-8">
                        <h3 className="text-lg font-medium text-light mb-4">Recommended Tools</h3>
                        <div className="space-y-3">
                            {guidedResources.map((resource, idx) => (
                                <Link key={idx} to={createPageUrl('Tools')} state={{ activeTool: resource.toolId }}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: (guidedLessons.length + idx) * 0.1 }}
                                        className="bg-cosmic-navy-light rounded-xl p-4 border border-cosmic hover:border-golden/50 transition-all group"
                                    >
                                        <div className="flex items-start gap-3">
                                            <Calculator className="h-5 w-5 text-golden flex-shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <h4 className="text-light text-sm font-medium mb-1 group-hover:text-golden transition-colors">
                                                    {resource.title}
                                                </h4>
                                                <p className="text-xs text-muted">{resource.description}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Assistant Access */}
                    <div className="bg-cosmic-navy-light rounded-xl p-5 border border-cosmic">
                        <div className="flex items-start gap-3 mb-4">
                            <MessageCircle className="h-5 w-5 text-golden flex-shrink-0 mt-0.5" />
                            <div>
                                <h4 className="text-light font-medium mb-1">Need to talk it through?</h4>
                                <p className="text-sm text-muted">
                                    The assistant can help you understand what's happening without pressure to act.
                                </p>
                            </div>
                        </div>
                        <Link to={createPageUrl('Assistant')}>
                            <Button className="w-full bg-golden hover:bg-golden-dark text-cosmic-navy">
                                Open Assistant
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}