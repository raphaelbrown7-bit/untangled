/**
 * useAssetAlerts — generates per-asset Smart Alerts based on wave + volatility context.
 * Called once on ProDashboard mount alongside useSmartAlerts.
 */
import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const WAVE_MESSAGES = {
    1: (name) => `${name} → Early positioning phase. Build your plan before momentum arrives.`,
    2: (name) => `${name} → Preparation phase. Build your plan before momentum returns.`,
    3: (name) => `${name} → Scaling phase starting. Review your profit plan and begin taking small profits.`,
    4: (name) => `${name} → Securing phase. Continue locking in gains and reduce exposure.`,
    5: (name) => `${name} → Caution phase. Review your profit plan and protect gains.`,
};

export function useAssetAlerts({ userEmail, plans = [], marketData, settings }) {
    const queryClient = useQueryClient();
    const seededRef = useRef(false);

    useEffect(() => {
        if (!userEmail || !marketData || !plans?.length || seededRef.current) return;
        seededRef.current = true;

        const seed = async () => {
            try {
                const existing = await base44.entities.SmartAlert.filter({
                    user_email: userEmail,
                    dismissed: false,
                });

                const existingTitles = new Set(existing.map(a => a.title));
                const { currentWave, volatilityLevel, trueCount } = marketData;

                const marketEnabled = settings ? settings.market_orientation_enabled !== false : true;
                const profitEnabled = settings ? settings.profit_plan_enabled !== false : true;
                const calmEnabled = settings ? settings.calm_room_enabled !== false : true;

                const toCreate = [];

                for (const plan of plans) {
                    const name = plan.asset_name;
                    if (!name) continue;

                    // Wave guidance alert per asset
                    if (marketEnabled && currentWave && WAVE_MESSAGES[currentWave]) {
                        const title = `${name} → Wave ${currentWave} Update`;
                        if (!existingTitles.has(title)) {
                            toCreate.push({
                                type: 'wave_confirmed',
                                category: 'market_orientation',
                                title,
                                message: WAVE_MESSAGES[currentWave](name),
                            });
                        }
                    }

                    // Confirmations building alert per asset
                    if (marketEnabled && trueCount >= 2) {
                        const title = `${name} → Confirmations Increasing`;
                        if (!existingTitles.has(title)) {
                            toCreate.push({
                                type: 'confirmations_increased',
                                category: 'market_orientation',
                                title,
                                message: `${name} → Confirmations increasing. Momentum may be building.`,
                            });
                        }
                    }

                    // Volatility alert per asset
                    if (calmEnabled && (volatilityLevel === 'elevated' || volatilityLevel === 'high')) {
                        const title = `${name} → Volatility Alert`;
                        if (!existingTitles.has(title)) {
                            toCreate.push({
                                type: 'volatility_trigger',
                                category: 'calm_room',
                                title,
                                message: `${name} → Volatility increased. Stay calm and avoid reactive decisions.`,
                            });
                        }
                    }
                }

                if (toCreate.length > 0) {
                    await Promise.all(
                        toCreate.map(alert =>
                            base44.entities.SmartAlert.create({
                                user_email: userEmail,
                                ...alert,
                                read: false,
                                dismissed: false,
                            })
                        )
                    );
                    queryClient.invalidateQueries({ queryKey: ['smartAlerts', userEmail] });
                }
            } catch {
                // fail silently — never break the UI
            }
        };

        seed();
    }, [userEmail, plans, marketData, settings]);
}