import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);

        const result = await base44.asServiceRole.integrations.Core.InvokeLLM({
            prompt: `You are an expert Elliott Wave analyst. Using your knowledge of current crypto market conditions as of today, analyze the current Bitcoin/crypto market structure.

Return a JSON object with:
- wave_number: current Elliott Wave number (1, 2, 3, 4, or 5) or corrective label (A, B, C)
- wave_label: short label like "Wave 3" or "Wave 4 Correction"
- phase: one of "accumulation", "expansion", "distribution", "correction"
- sentiment: one of "bullish", "neutral", "bearish"
- confidence: number 0-100 indicating confidence in analysis
- description: 1 sentence explaining current market position
- color: hex color appropriate for this wave (e.g. green for bullish waves, orange for corrections)
- shape: "uptrend" | "downtrend" | "sideways" — describes the wave direction

Base this on current known market conditions, recent price action, macro factors, and institutional flows. Be specific and honest about uncertainty.`,
            add_context_from_internet: true,
            response_json_schema: {
                type: "object",
                properties: {
                    wave_number: { type: "string" },
                    wave_label: { type: "string" },
                    phase: { type: "string" },
                    sentiment: { type: "string" },
                    confidence: { type: "number" },
                    description: { type: "string" },
                    color: { type: "string" },
                    shape: { type: "string" }
                }
            }
        });

        return Response.json({ success: true, wave: result });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});