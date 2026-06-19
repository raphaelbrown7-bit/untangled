import { base44 } from '@/api/base44Client';
import { PersonalizationEngine } from './PersonalizationEngine';

export class AIPersonalizationEngine {
    /**
     * Generate AI-powered personalized learning recommendations
     * Analyzes user progress, interactions, pace, and performance to suggest next steps
     */
    static async generatePersonalizedPath(userEmail) {
        let progress = null;
        let learningProfile = null;
        try {
            // Gather comprehensive user data
            const profile = await PersonalizationEngine.getUserProfile(userEmail);
            ({ progress, learningProfile } = profile);
            const { interactions } = profile;

            // Calculate learning metrics
            const learningMetrics = this.calculateLearningMetrics(progress, learningProfile, interactions);

            // Generate AI recommendations using LLM
            const recommendations = await base44.integrations.Core.InvokeLLM({
                prompt: this.buildPersonalizationPrompt(progress, learningProfile, interactions, learningMetrics),
                response_json_schema: {
                    type: "object",
                    properties: {
                        next_steps: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    title: { type: "string" },
                                    description: { type: "string" },
                                    type: { type: "string" },
                                    page: { type: "string" },
                                    priority: { type: "string" },
                                    reasoning: { type: "string" }
                                }
                            }
                        },
                        resource_recommendations: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    title: { type: "string" },
                                    description: { type: "string" },
                                    difficulty: { type: "string" },
                                    category: { type: "string" },
                                    reasoning: { type: "string" }
                                }
                            }
                        },
                        difficulty_adjustment: {
                            type: "object",
                            properties: {
                                current_level: { type: "string" },
                                recommended_level: { type: "string" },
                                reasoning: { type: "string" }
                            }
                        },
                        learning_insights: {
                            type: "object",
                            properties: {
                                strengths: { type: "array", items: { type: "string" } },
                                areas_for_growth: { type: "array", items: { type: "string" } },
                                pace_assessment: { type: "string" },
                                motivational_message: { type: "string" }
                            }
                        }
                    }
                }
            });

            return recommendations;
        } catch (error) {
            console.error('AI personalization failed:', error);
            return this.getFallbackRecommendations(progress, learningProfile);
        }
    }

    /**
     * Calculate learning pace, consistency, and performance metrics
     */
    static calculateLearningMetrics(progress, learningProfile, interactions) {
        const pillarsCompleted = [
            progress?.pillar_1_completed,
            progress?.pillar_2_completed,
            progress?.pillar_3_completed,
            progress?.pillar_4_completed,
            progress?.pillar_5_completed
        ].filter(Boolean).length;

        const totalModulesCompleted = learningProfile?.completed_modules?.length || 0;
        const totalInteractions = interactions?.length || 0;

        // Calculate average time per interaction
        const avgTimePerInteraction = interactions?.reduce((sum, i) => sum + (i.duration_seconds || 0), 0) / 
            (totalInteractions || 1);

        // Learning pace: slow (<3min avg), moderate (3-7min), fast (>7min)
        let learningPace = 'moderate';
        if (avgTimePerInteraction < 180) learningPace = 'fast';
        else if (avgTimePerInteraction > 420) learningPace = 'slow';

        // Consistency: track last active date
        const daysSinceActive = learningProfile?.last_active_date
            ? Math.floor((Date.now() - new Date(learningProfile.last_active_date)) / (1000 * 60 * 60 * 24))
            : null;

        // Performance: completion rate
        const completionRate = totalModulesCompleted / (totalModulesCompleted + pillarsCompleted + 1);

        return {
            pillarsCompleted,
            totalModulesCompleted,
            totalInteractions,
            learningPace,
            avgTimePerInteraction,
            daysSinceActive,
            completionRate,
            preferredPace: learningProfile?.preferred_learning_pace || 'moderate'
        };
    }

    /**
     * Build detailed prompt for LLM personalization
     */
    static buildPersonalizationPrompt(progress, learningProfile, interactions, metrics) {
        const pillarsStatus = {
            pillar1: progress?.pillar_1_completed || false,
            pillar2: progress?.pillar_2_completed || false,
            pillar3: progress?.pillar_3_completed || false,
            pillar4: progress?.pillar_4_completed || false,
            pillar5: progress?.pillar_5_completed || false
        };

        return `You are a financial education AI assistant helping personalize a user's learning journey in a wealth education platform called "Untangled".

USER PROFILE:
- Pillars Completed: ${metrics.pillarsCompleted} out of 5
  * Pillar 1 (Personal Positioning): ${pillarsStatus.pillar1 ? 'Completed' : 'Not started'}
  * Pillar 2 (Strategic Movement): ${pillarsStatus.pillar2 ? 'Completed' : 'Not started'}
  * Pillar 3 (Tactical Navigation): ${pillarsStatus.pillar3 ? 'Completed' : 'Not started'}
  * Pillar 4 (Personal Architecture): ${pillarsStatus.pillar4 ? 'Completed' : 'Not started'}
  * Pillar 5 (Wealth Continuity): ${pillarsStatus.pillar5 ? 'Completed' : 'Not started'}
- Fundamental Modules Completed: ${metrics.totalModulesCompleted}
- Total Learning Interactions: ${metrics.totalInteractions}
- Learning Pace: ${metrics.learningPace} (preferred: ${metrics.preferredPace})
- Average Time Per Session: ${Math.round(metrics.avgTimePerInteraction / 60)} minutes
- Days Since Last Active: ${metrics.daysSinceActive || 'Active today'}
- User Interests: ${learningProfile?.interests?.join(', ') || 'Not specified'}
- Current Struggles: ${learningProfile?.struggles?.join(', ') || 'None identified'}
- Learning Goals: ${learningProfile?.learning_goals?.join(', ') || 'Not specified'}

PLATFORM STRUCTURE:
1. Five Pillars (must complete in order):
   - Pillar 1: Personal Positioning
   - Pillar 2: Strategic Movement  
   - Pillar 3: Tactical Navigation
   - Pillar 4: Personal Architecture
   - Pillar 5: Wealth Continuity

2. Fundamental Modules (must complete in order):
   - Crypto Fundamentals
   - Stock Market Fundamentals
   - Real Estate Fundamentals

3. Available Tools:
   - Portfolio Simulator
   - Net Worth Calculator
   - Scenario Planner
   - Risk Exposure Calculator
   - Decision Clarity Tool

Based on this data, provide personalized recommendations:

1. NEXT STEPS (3-5 specific actions):
   - Suggest the most relevant next pillar, module, or tool
   - Consider the user's pace, interests, and completion status
   - Mix learning content with practical tools
   - Available pages: ProPillar1, ProPillar2, ProPillar3, ProPillar4, ProPillar5, CryptoFundamentals, StocksFundamentals, RealEstateFundamentals, Tools, Resources, Assistant

2. RESOURCE RECOMMENDATIONS (3-4 resources):
   - Suggest specific topics the user should explore
   - Adjust difficulty based on their progress and pace
   - Categories: article, video, tool, guide, worksheet
   - Difficulty: beginner, intermediate, advanced

3. DIFFICULTY ADJUSTMENT:
   - Assess if the user should continue at current level, increase, or slow down
   - Consider pace, completion rate, and struggles

4. LEARNING INSIGHTS:
   - Identify 2-3 strengths based on completed areas
   - Suggest 2-3 areas for growth
   - Provide pace assessment (too fast, ideal, could accelerate)
   - Give a brief motivational message personalized to their journey

Be specific, actionable, and empathetic. Focus on progress, not pressure.`;
    }

    /**
     * Fallback recommendations if AI fails
     */
    static getFallbackRecommendations(progress, learningProfile) {
        const pillarsCompleted = [
            progress?.pillar_1_completed,
            progress?.pillar_2_completed,
            progress?.pillar_3_completed,
            progress?.pillar_4_completed,
            progress?.pillar_5_completed
        ].filter(Boolean).length;

        return {
            next_steps: [
                {
                    title: pillarsCompleted === 0 ? 'Start with Pillar 1' : `Continue to Pillar ${pillarsCompleted + 1}`,
                    description: 'Build your financial foundation step by step',
                    type: 'pillar',
                    page: `ProPillar${pillarsCompleted + 1}`,
                    priority: 'high',
                    reasoning: 'Sequential learning builds strong fundamentals'
                },
                {
                    title: 'Explore Decision Tools',
                    description: 'Apply your knowledge with practical calculators',
                    type: 'tool',
                    page: 'Tools',
                    priority: 'medium',
                    reasoning: 'Hands-on practice reinforces concepts'
                }
            ],
            resource_recommendations: [
                {
                    title: 'Getting Started Guide',
                    description: 'Essential concepts for beginners',
                    difficulty: 'beginner',
                    category: 'guide',
                    reasoning: 'Build a strong foundation'
                }
            ],
            difficulty_adjustment: {
                current_level: 'beginner',
                recommended_level: 'beginner',
                reasoning: 'Continue building fundamentals at your own pace'
            },
            learning_insights: {
                strengths: ['Starting your journey', 'Commitment to learning'],
                areas_for_growth: ['Complete first pillar', 'Explore fundamentals'],
                pace_assessment: 'Learn at your own comfortable pace',
                motivational_message: 'Every expert was once a beginner. You\'re on the right path.'
            }
        };
    }

    /**
     * Track learning pace and update profile
     */
    static async updateLearningMetrics(userEmail, sessionDuration, moduleCompleted = null) {
        const profile = await base44.entities.UserLearningProfile.filter({ user_email: userEmail });
        if (profile.length === 0) return;

        const current = profile[0];
        const timeSpent = current.time_spent_per_topic || {};

        // Update time tracking
        const topic = moduleCompleted || 'general';
        timeSpent[topic] = (timeSpent[topic] || 0) + sessionDuration;

        // Determine pace based on session duration
        let pace = current.preferred_learning_pace || 'moderate';
        if (sessionDuration > 600) pace = 'slow'; // >10 min
        else if (sessionDuration < 180) pace = 'fast'; // <3 min

        await base44.entities.UserLearningProfile.update(current.id, {
            time_spent_per_topic: timeSpent,
            preferred_learning_pace: pace,
            last_active_date: new Date().toISOString()
        });
    }

    /**
     * Smart content difficulty adjuster
     */
    static async adjustContentDifficulty(userEmail, currentDifficulty, performanceMetric) {
        // Performance metric: 0-1 scale (completion rate, quiz scores, etc.)
        if (performanceMetric > 0.8 && currentDifficulty === 'beginner') {
            return 'intermediate';
        } else if (performanceMetric > 0.85 && currentDifficulty === 'intermediate') {
            return 'advanced';
        } else if (performanceMetric < 0.5 && currentDifficulty === 'advanced') {
            return 'intermediate';
        } else if (performanceMetric < 0.4 && currentDifficulty === 'intermediate') {
            return 'beginner';
        }
        return currentDifficulty;
    }
}