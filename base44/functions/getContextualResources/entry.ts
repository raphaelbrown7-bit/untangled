import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

// Returns market-coordinated YouTube resource recommendations
// based on current CryptoGPS stage, recent news, and trusted sources

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);

        const user = await base44.auth.me();
        if (!user) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Fetch current market context from database
        const [gpsResults, signalResults, trustedSources, recentIntel] = await Promise.all([
            base44.entities.CryptoGPSState.list('-updated_date', 1),
            base44.entities.SignalNoiseState.list('-updated_date', 1),
            base44.entities.TrustedSource.filter({ is_active: true, health_status: 'live', platform: 'youtube' }),
            base44.entities.DailyIntelligence.list('-published_date', 5),
        ]);

        const gps = gpsResults[0] || null;
        const signal = signalResults[0] || null;

        // Build context summary for the LLM
        const cycleStage = gps?.current_stage || 'infrastructure';
        const signalState = signal?.current_state || 'balanced';
        const recentTopics = recentIntel.map(a => a.title).join(', ') || 'general crypto market';

        const sourceList = trustedSources.map(s => ({
            name: s.name,
            url: s.url,
            tag: s.tag,
            description: s.description,
        }));

        const prompt = `You are a crypto education curator for the Untangled platform.

Current market context:
- Cycle stage: ${cycleStage}
- Signal vs Noise state: ${signalState}
- Recent news topics: ${recentTopics}
- GPS summary: ${gps?.where_we_are || 'Building infrastructure phase'}

Available trusted YouTube channels:
${JSON.stringify(sourceList, null, 2)}

Based on the current market conditions and what users most need to understand RIGHT NOW, recommend 3 of these channels with a specific reason tied to the current moment. Do not recommend channels not in the list above.

For each recommendation, suggest a specific search query the user could use on that channel's page to find the most relevant current content.

Keep tone calm, educational, no hype.`;

        const result = await base44.integrations.Core.InvokeLLM({
            prompt,
            response_json_schema: {
                type: 'object',
                properties: {
                    market_context_summary: { type: 'string' },
                    recommendations: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                name: { type: 'string' },
                                url: { type: 'string' },
                                tag: { type: 'string' },
                                why_now: { type: 'string' },
                                search_query: { type: 'string' },
                            }
                        }
                    }
                }
            }
        });

        return Response.json({
            cycle_stage: cycleStage,
            signal_state: signalState,
            ...result,
        });

    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});