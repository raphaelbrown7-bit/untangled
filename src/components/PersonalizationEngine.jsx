import { base44 } from '@/api/base44Client';

export class PersonalizationEngine {
    static async getUserProfile(userEmail) {
        const [progress, learningProfile, interactions] = await Promise.all([
            base44.entities.UserProgress.filter({ user_email: userEmail }).then(r => r[0]),
            base44.entities.UserLearningProfile.filter({ user_email: userEmail }).then(r => r[0]),
            base44.entities.UserInteraction.filter({ user_email: userEmail })
        ]);

        return { progress, learningProfile, interactions };
    }

    static calculateRiskProfile(profile) {
        const { progress, learningProfile, interactions } = profile;
        
        // Calculate based on pillar completion and interactions
        const pillarsCompleted = [
            progress?.pillar_1_completed,
            progress?.pillar_2_completed,
            progress?.pillar_3_completed,
            progress?.pillar_4_completed,
            progress?.pillar_5_completed
        ].filter(Boolean).length;

        // Check for crypto/risk-related interactions
        const riskInteractions = interactions?.filter(i => 
            i.item_category?.includes('crypto') || 
            i.item_category?.includes('risk')
        ).length || 0;

        // Risk profile: conservative, moderate, advanced
        if (pillarsCompleted >= 4 || riskInteractions > 10) return 'advanced';
        if (pillarsCompleted >= 2 || riskInteractions > 5) return 'moderate';
        return 'conservative';
    }

    static getPersonalizedVolatilityLessons(riskProfile, progress) {
        const allLessons = [
            {
                id: 'patience',
                title: 'Patience Is the Real Strategy',
                description: 'Understanding why waiting beats timing',
                page: 'ProPillar2',
                minRisk: 'conservative',
                prereq: 'pillar_1_completed'
            },
            {
                id: 'preservation',
                title: 'Preservation Over Panic',
                description: 'Protecting what you have during volatility',
                page: 'ProPillar2',
                minRisk: 'conservative',
                prereq: 'pillar_1_completed'
            },
            {
                id: 'strategic-movement',
                title: 'Strategic Movement in Uncertainty',
                description: 'How to act without perfect information',
                page: 'ProPillar3',
                minRisk: 'moderate',
                prereq: 'pillar_2_completed'
            },
            {
                id: 'architecture',
                title: 'Why Structure Matters Now',
                description: 'Building systems that survive volatility',
                page: 'ProPillar4',
                minRisk: 'moderate',
                prereq: 'pillar_3_completed'
            },
            {
                id: 'crypto-ecosystem',
                title: 'Understanding Crypto Volatility',
                description: 'Why crypto behaves differently and what that means',
                page: 'ProPillar4',
                minRisk: 'advanced',
                prereq: 'pillar_3_completed'
            }
        ];

        const riskLevels = { conservative: 1, moderate: 2, advanced: 3 };
        const userRiskLevel = riskLevels[riskProfile];

        return allLessons.filter(lesson => {
            const lessonRiskLevel = riskLevels[lesson.minRisk];
            const hasPrereq = !lesson.prereq || progress?.[lesson.prereq];
            return lessonRiskLevel <= userRiskLevel && hasPrereq;
        }).slice(0, 3);
    }

    static getPersonalizedTools(riskProfile, interactions) {
        const toolsByRisk = {
            conservative: ['decision', 'emergency', 'compounding'],
            moderate: ['decision', 'risk', 'compounding'],
            advanced: ['risk', 'compounding']
        };

        const usedTools = new Set(
            interactions?.filter(i => i.interaction_type === 'tool_use')
                .map(i => i.item_id) || []
        );

        const recommendedTools = toolsByRisk[riskProfile] || toolsByRisk.conservative;
        return recommendedTools.filter(tool => !usedTools.has(tool));
    }

    static getMarketGuidance(riskProfile, pillarsCompleted) {
        if (riskProfile === 'conservative' && pillarsCompleted < 2) {
            return {
                message: 'Focus on learning fundamentals before reacting to market moves.',
                action: 'Continue with Pillar 2 to build your foundation.',
                urgency: 'low'
            };
        }

        if (riskProfile === 'moderate' && pillarsCompleted >= 2) {
            return {
                message: 'You have a foundation. Market volatility is normal—your systems should handle this.',
                action: 'Review your risk exposure using the Risk Calculator.',
                urgency: 'medium'
            };
        }

        if (riskProfile === 'advanced' && pillarsCompleted >= 4) {
            return {
                message: 'Your understanding gives you an edge. Volatility creates opportunity for the prepared.',
                action: 'Consider reviewing your strategic positioning and opportunity fund.',
                urgency: 'low'
            };
        }

        return {
            message: 'Markets move. Your understanding protects you more than quick decisions.',
            action: 'Continue building your knowledge at your own pace.',
            urgency: 'low'
        };
    }

    static async trackInteraction(userEmail, type, itemId, category, metadata = {}) {
        try {
            await base44.entities.UserInteraction.create({
                user_email: userEmail,
                interaction_type: type,
                item_id: itemId,
                item_category: category,
                metadata
            });
        } catch (error) {
            console.error('Failed to track interaction:', error);
        }
    }
}