/**
 * useSmartAlerts — generates Smart Alerts based on current market data.
 * Call this once on ProDashboard mount to seed alerts for the current session.
 */
import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

// Generates calm, context-driven alert messages per type
function buildAlert(type, context = {}) {
    switch (type) {
        case 'wave_confirmed':
            return {
                type,
                category: 'market_orientation',
                title: `Wave ${context.wave} Confirmed`,
                message: `Wave ${context.wave} has been confirmed. Momentum is improving and profit planning may now matter more.`,
            };
        case 'wave_changed':
            return {
                type,
                category: 'market_orientation',
                title: 'Market Orientation Updated',
                message: `Market Orientation has shifted from Wave ${context.from} to Wave ${context.to}. Your context has been updated.`,
            };
        case 'confirmations_increased':
            return {
                type,
                category: 'market_orientation',
                title: 'Confirmations Increased',
                message: `Wave ${context.wave} confirmations increased from ${context.from} of 6 to ${context.to} of 6. Structure is strengthening.`,
            };
        case 'profit_plan_review':
            return {
                type,
                category: 'profit_plan',
                title: 'Profit Plan Worth Reviewing',
                message: `Current market phase may support reviewing your profit plan. No action required — just worth a look.`,
            };
        case 'corrective_structure':
            return {
                type,
                category: 'market_orientation',
                title: 'Market Remains Corrective',
                message: `Market remains corrective. Patience still matters more than reaction right now.`,
            };
        case 'volatility_trigger':
            return {
                type,
                category: 'calm_room',
                title: 'Volatility Increased',
                message: `Volatility has increased. Consider reviewing the Calm Room before making any decisions.`,
            };
        default:
            return null;
    }
}

export function useSmartAlerts({ userEmail, marketData, settings }) {
    const queryClient = useQueryClient();
    const seededRef = useRef(false);

    useEffect(() => {
        if (!userEmail || !marketData || seededRef.current) return;
        seededRef.current = true;

        const seed = async () => {
            // Check what alerts already exist (undismissed) to avoid duplication
            const existing = await base44.entities.SmartAlert.filter({
                user_email: userEmail,
                dismissed: false,
            });

            const existingTypes = new Set(existing.map(a => a.type));

            const toCreate = [];

            // Wave confirmations logic
            const { trueCount, currentWave, structuralStatus, volatilityLevel } = marketData;

            // Check user settings (default true if no settings yet)
            const marketEnabled = settings ? settings.market_orientation_enabled !== false : true;
            const profitEnabled = settings ? settings.profit_plan_enabled !== false : true;
            const calmEnabled = settings ? settings.calm_room_enabled !== false : true;

            if (marketEnabled) {
                // Corrective structure alert (always relevant in Wave 1 or 2)
                if ((currentWave === 1 || currentWave === 2) && !existingTypes.has('corrective_structure')) {
                    toCreate.push(buildAlert('corrective_structure'));
                }

                // Strong confirmations — suggest wave_confirmed alert
                if (trueCount >= 3 && !existingTypes.has('wave_confirmed')) {
                    toCreate.push(buildAlert('wave_confirmed', { wave: currentWave }));
                }

                // Moderate confirmations — suggest confirmations_increased
                if (trueCount >= 2 && trueCount < 3 && !existingTypes.has('confirmations_increased')) {
                    toCreate.push(buildAlert('confirmations_increased', { wave: currentWave, from: trueCount - 1, to: trueCount }));
                }
            }

            if (profitEnabled && (currentWave === 3 || currentWave === 5) && !existingTypes.has('profit_plan_review')) {
                toCreate.push(buildAlert('profit_plan_review'));
            }

            if (calmEnabled && (volatilityLevel === 'elevated' || volatilityLevel === 'high') && !existingTypes.has('volatility_trigger')) {
                toCreate.push(buildAlert('volatility_trigger'));
            }

            if (toCreate.length > 0) {
                await Promise.all(
                    toCreate
                        .filter(Boolean)
                        .map(alert =>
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
        };

        seed();
    }, [userEmail, marketData, settings]);
}