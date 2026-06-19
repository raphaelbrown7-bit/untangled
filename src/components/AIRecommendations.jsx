import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
    Sparkles, 
    ArrowRight, 
    TrendingUp, 
    BookOpen, 
    Lightbulb,
    Target,
    Award,
    Clock,
    Loader2
} from 'lucide-react';
import { AIPersonalizationEngine } from './AIPersonalizationEngine';

export default function AIRecommendations({ userEmail, progress, learningProfile }) {
    const [recommendations, setRecommendations] = useState(null);
    const [loading, setLoading] = useState(true);
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        if (userEmail) {
            loadRecommendations();
        }
    }, [userEmail, progress, learningProfile]);

    const loadRecommendations = async () => {
        setLoading(true);
        try {
            const recs = await AIPersonalizationEngine.generatePersonalizedPath(userEmail);
            setRecommendations(recs);
        } catch (error) {
            console.error('Failed to load AI recommendations:', error);
        } finally {
            setLoading(false);
        }
    };

    const getPriorityColor = (priority) => {
        switch (priority?.toLowerCase()) {
            case 'high': return 'bg-red-500/10 text-red-400 border-red-500/20';
            case 'medium': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
            case 'low': return 'bg-green-500/10 text-green-400 border-green-500/20';
            default: return 'bg-golden/10 text-golden border-golden/20';
        }
    };

    const getDifficultyColor = (difficulty) => {
        switch (difficulty?.toLowerCase()) {
            case 'beginner': return 'text-green-400';
            case 'intermediate': return 'text-yellow-400';
            case 'advanced': return 'text-red-400';
            default: return 'text-muted';
        }
    };

    if (loading) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-cosmic-navy-light rounded-2xl p-8 border border-cosmic mb-8"
            >
                <div className="flex items-center justify-center gap-3">
                    <Loader2 className="h-5 w-5 text-golden animate-spin" />
                    <p className="text-muted">AI is analyzing your learning journey...</p>
                </div>
            </motion.div>
        );
    }

    if (!recommendations) return null;

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
        >
            <Card className="bg-cosmic-navy-light border-golden/30 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-golden/5 to-transparent">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-golden/10">
                                <Sparkles className="h-5 w-5 text-golden" />
                            </div>
                            <div>
                                <CardTitle className="text-2xl text-light flex items-center gap-2">
                                    AI-Powered Learning Path
                                </CardTitle>
                                <CardDescription className="text-muted mt-1">
                                    Personalized recommendations based on your progress and pace
                                </CardDescription>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={loadRecommendations}
                            className="text-golden hover:text-golden-dark"
                        >
                            Refresh
                        </Button>
                    </div>
                </CardHeader>

                <CardContent className="p-6 space-y-6">
                    {/* Learning Insights */}
                    {recommendations.learning_insights && (
                        <div className="bg-cosmic-navy-lighter rounded-xl p-5 border border-cosmic">
                            <div className="flex items-start gap-3 mb-4">
                                <Lightbulb className="h-5 w-5 text-golden mt-0.5" />
                                <div className="flex-1">
                                    <h3 className="text-lg font-medium text-light mb-2">Your Progress Insights</h3>
                                    <p className="text-muted italic mb-4">
                                        "{recommendations.learning_insights.motivational_message}"
                                    </p>
                                    
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <h4 className="text-sm font-medium text-golden mb-2 flex items-center gap-2">
                                                <Award className="h-4 w-4" />
                                                Your Strengths
                                            </h4>
                                            <ul className="space-y-1">
                                                {recommendations.learning_insights.strengths?.map((strength, idx) => (
                                                    <li key={idx} className="text-sm text-light flex items-start gap-2">
                                                        <span className="text-golden">✓</span>
                                                        {strength}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-medium text-golden mb-2 flex items-center gap-2">
                                                <Target className="h-4 w-4" />
                                                Areas for Growth
                                            </h4>
                                            <ul className="space-y-1">
                                                {recommendations.learning_insights.areas_for_growth?.map((area, idx) => (
                                                    <li key={idx} className="text-sm text-muted flex items-start gap-2">
                                                        <span>→</span>
                                                        {area}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-cosmic">
                                        <div className="flex items-center gap-2">
                                            <Clock className="h-4 w-4 text-muted" />
                                            <span className="text-sm text-muted">
                                                Pace: <span className="text-light">{recommendations.learning_insights.pace_assessment}</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Next Steps */}
                    <div>
                        <h3 className="text-lg font-medium text-light mb-4 flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-golden" />
                            Recommended Next Steps
                        </h3>
                        <div className="space-y-3">
                            {recommendations.next_steps?.slice(0, expanded ? undefined : 3).map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <Link to={createPageUrl(step.page)}>
                                        <div className="bg-cosmic-navy-lighter rounded-lg p-4 border border-cosmic hover:border-golden/50 transition-all group">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <h4 className="text-base font-medium text-light group-hover:text-golden transition-colors">
                                                            {step.title}
                                                        </h4>
                                                        {step.priority && (
                                                            <Badge className={`text-xs ${getPriorityColor(step.priority)}`}>
                                                                {step.priority}
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <p className="text-sm text-muted mb-2">{step.description}</p>
                                                    <p className="text-xs text-muted italic">💡 {step.reasoning}</p>
                                                </div>
                                                <ArrowRight className="h-5 w-5 text-muted group-hover:text-golden transition-colors flex-shrink-0 mt-1" />
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                        {recommendations.next_steps?.length > 3 && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setExpanded(!expanded)}
                                className="mt-3 text-golden hover:text-golden-dark"
                            >
                                {expanded ? 'Show Less' : `Show ${recommendations.next_steps.length - 3} More`}
                            </Button>
                        )}
                    </div>

                    {/* Resource Recommendations */}
                    {recommendations.resource_recommendations?.length > 0 && (
                        <div>
                            <h3 className="text-lg font-medium text-light mb-4 flex items-center gap-2">
                                <BookOpen className="h-5 w-5 text-golden" />
                                Suggested Resources
                            </h3>
                            <div className="grid md:grid-cols-2 gap-3">
                                {recommendations.resource_recommendations.map((resource, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="bg-cosmic-navy-lighter rounded-lg p-4 border border-cosmic"
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <h4 className="text-sm font-medium text-light">{resource.title}</h4>
                                            <Badge className={`text-xs ${getDifficultyColor(resource.difficulty)}`}>
                                                {resource.difficulty}
                                            </Badge>
                                        </div>
                                        <p className="text-xs text-muted mb-2">{resource.description}</p>
                                        <p className="text-xs text-muted italic">💡 {resource.reasoning}</p>
                                        <div className="mt-2">
                                            <span className="text-xs text-golden capitalize">{resource.category}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Difficulty Adjustment */}
                    {recommendations.difficulty_adjustment && (
                        <div className="bg-cosmic-navy-lighter rounded-lg p-4 border border-cosmic">
                            <div className="flex items-start gap-3">
                                <Target className="h-5 w-5 text-golden mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-medium text-light mb-1">Difficulty Recommendation</h4>
                                    <p className="text-sm text-muted mb-2">
                                        Current: <span className="text-light capitalize">{recommendations.difficulty_adjustment.current_level}</span>
                                        {' → '}
                                        Suggested: <span className="text-golden capitalize">{recommendations.difficulty_adjustment.recommended_level}</span>
                                    </p>
                                    <p className="text-xs text-muted italic">{recommendations.difficulty_adjustment.reasoning}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </motion.section>
    );
}