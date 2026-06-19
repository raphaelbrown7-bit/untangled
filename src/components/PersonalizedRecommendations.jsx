import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { BookOpen, TrendingUp, AlertCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function PersonalizedRecommendations({ learningProfile }) {
    if (!learningProfile) return null;

    const interests = learningProfile.interests || [];
    const struggles = learningProfile.struggles || [];
    const completed = learningProfile.completed_modules || [];

    // Recommend based on interests
    const getInterestRecommendations = () => {
        const recommendations = [];
        
        if (interests.includes('continuity') || interests.includes('legacy')) {
            recommendations.push({
                title: 'Deep Dive: Building Legacy Wealth',
                description: 'Advanced strategies for multi-generational wealth transfer',
                link: 'ProPillar5',
                icon: TrendingUp
            });
        }
        
        if (interests.includes('crypto') || interests.includes('blockchain')) {
            recommendations.push({
                title: 'Crypto Fundamentals',
                description: 'Complete guide to understanding cryptocurrency',
                link: 'CryptoFundamentals',
                icon: BookOpen
            });
        }

        if (interests.includes('architecture') || interests.includes('systems')) {
            recommendations.push({
                title: 'Personal Architecture',
                description: 'Design financial systems that fit your life',
                link: 'ProPillar4',
                icon: BookOpen
            });
        }

        return recommendations;
    };

    // Recommend remedial content for struggles
    const getStruggleRecommendations = () => {
        const recommendations = [];
        
        if (struggles.includes('decentralization') || struggles.includes('blockchain')) {
            recommendations.push({
                title: 'Crypto Basics Review',
                description: 'Simplified explanations of core concepts',
                link: 'CryptoFundamentals',
                icon: AlertCircle,
                type: 'remedial'
            });
        }

        if (struggles.includes('ownership') || struggles.includes('custody')) {
            recommendations.push({
                title: 'Understanding Ownership',
                description: 'Clear breakdown of what ownership really means',
                link: 'ProPillar2',
                icon: AlertCircle,
                type: 'remedial'
            });
        }

        return recommendations;
    };

    const interestRecs = getInterestRecommendations();
    const struggleRecs = getStruggleRecommendations();

    if (interestRecs.length === 0 && struggleRecs.length === 0) {
        return null;
    }

    return (
        <div className="space-y-6">
            {/* Based on Your Interests */}
            {interestRecs.length > 0 && (
                <div>
                    <h3 className="text-xl font-light text-light mb-4 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-golden" />
                        Recommended for You
                    </h3>
                    <div className="grid gap-4">
                        {interestRecs.map((rec, idx) => (
                            <Link key={idx} to={createPageUrl(rec.link)}>
                                <div className="p-5 rounded-xl bg-cosmic-navy-light border border-cosmic hover:border-golden/50 transition-all">
                                    <div className="flex items-start gap-3">
                                        <rec.icon className="h-6 w-6 text-golden mt-1" />
                                        <div>
                                            <h4 className="text-light font-medium mb-1">{rec.title}</h4>
                                            <p className="text-muted text-sm">{rec.description}</p>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            {/* Need More Clarity? */}
            {struggleRecs.length > 0 && (
                <div>
                    <h3 className="text-xl font-light text-light mb-4 flex items-center gap-2">
                        <AlertCircle className="h-5 w-5 text-blue-400" />
                        Build Stronger Foundation
                    </h3>
                    <div className="grid gap-4">
                        {struggleRecs.map((rec, idx) => (
                            <Link key={idx} to={createPageUrl(rec.link)}>
                                <div className="p-5 rounded-xl bg-cosmic-navy-light border border-blue-500/20 hover:border-blue-400/50 transition-all">
                                    <div className="flex items-start gap-3">
                                        <rec.icon className="h-6 w-6 text-blue-400 mt-1" />
                                        <div>
                                            <h4 className="text-light font-medium mb-1">{rec.title}</h4>
                                            <p className="text-muted text-sm">{rec.description}</p>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}