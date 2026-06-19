import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

const VALID_CATEGORIES = ['infrastructure', 'institutional', 'protocol', 'regulatory', 'tokenization', 'payment', 'custody', 'oracle', 'cross-chain'];
const VALID_STAGES = ['infrastructure', 'deployment', 'liquidity'];

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    // ── Step 1: Fetch today's top crypto news with real internet context ──
    const today = new Date().toISOString().slice(0, 10);

    const rawNews = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt: `Today is ${today}. Search the internet and find the 3 most significant real cryptocurrency and blockchain news stories from the last 24-48 hours.

ONLY include stories that:
- Are from verifiable, reputable sources (Reuters, Bloomberg, CoinDesk, The Block, Decrypt, official company announcements, government websites)
- Contain real, confirmed facts — no speculation, no unverified rumours
- Are relevant to crypto ecosystem development (not just price movements)

For each story, return a JSON object with:
- title: concise headline
- what_happened: 2-3 sentences of factual summary
- why_it_matters: why this is significant for the ecosystem
- ecosystem_category: one of [infrastructure, institutional, protocol, regulatory, tokenization, payment, custody, oracle, cross-chain]
- related_assets: array of relevant ticker symbols (e.g. ["BTC", "ETH"])
- cycle_stage: one of [infrastructure, deployment, liquidity]
- what_it_means: plain English explanation for a non-expert investor
- sixty_second_takeaway: a calm, patient 2-3 sentence summary
- sources: array with one string "Compiled by the Untangled team from verified public sources."
- published_date: "${today}"
- confidence_score: a number 1-10 indicating how confident you are this is verified fact (only include if 8 or above)

Return ONLY a JSON object with key "articles" containing an array. Do not include any articles with confidence_score below 8.`,
      add_context_from_internet: true,
      model: 'gemini_3_1_pro',
      response_json_schema: {
        type: 'object',
        properties: {
          articles: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                title: { type: 'string' },
                what_happened: { type: 'string' },
                why_it_matters: { type: 'string' },
                ecosystem_category: { type: 'string' },
                related_assets: { type: 'array', items: { type: 'string' } },
                cycle_stage: { type: 'string' },
                what_it_means: { type: 'string' },
                sixty_second_takeaway: { type: 'string' },
                sources: { type: 'array', items: { type: 'string' } },
                published_date: { type: 'string' },
                confidence_score: { type: 'number' },
              }
            }
          }
        }
      }
    });

    const articles = rawNews?.articles || [];

    if (articles.length === 0) {
      return Response.json({ message: 'No high-confidence articles found today.', date: today });
    }

    // ── Step 2: Fact-check each article with a second independent LLM call ──
    const verifiedArticles = [];

    for (const article of articles) {
      const check = await base44.asServiceRole.integrations.Core.InvokeLLM({
        prompt: `You are a fact-checking assistant. Verify this news claim by searching the internet:

CLAIM: "${article.title}"
DETAILS: "${article.what_happened}"

Search for this story independently. Answer:
1. Is this a real, verifiable news story from today or the last 48 hours?
2. Are the key facts stated accurate based on what you find?
3. Is this from credible sources?

Return JSON: { "verified": true/false, "reason": "brief explanation" }`,
        add_context_from_internet: true,
        model: 'gemini_3_flash',
        response_json_schema: {
          type: 'object',
          properties: {
            verified: { type: 'boolean' },
            reason: { type: 'string' }
          }
        }
      });

      if (check?.verified === true) {
        // Sanitise category and stage fields to valid enum values
        const category = VALID_CATEGORIES.includes(article.ecosystem_category)
          ? article.ecosystem_category
          : 'institutional';
        const stage = VALID_STAGES.includes(article.cycle_stage)
          ? article.cycle_stage
          : 'deployment';

        verifiedArticles.push({
          title: article.title,
          what_happened: article.what_happened,
          why_it_matters: article.why_it_matters,
          ecosystem_category: category,
          related_assets: article.related_assets || [],
          cycle_stage: stage,
          what_it_means: article.what_it_means || '',
          sixty_second_takeaway: article.sixty_second_takeaway || '',
          sources: ['Compiled by the Untangled team from verified public sources.'],
          published_date: today,
        });
      }
    }

    // ── Step 3: Save verified articles to DailyIntelligence entity ──
    if (verifiedArticles.length > 0) {
      await base44.asServiceRole.entities.DailyIntelligence.bulkCreate(verifiedArticles);
    }

    return Response.json({
      success: true,
      date: today,
      fetched: articles.length,
      verified_and_saved: verifiedArticles.length,
      skipped: articles.length - verifiedArticles.length,
    });

  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});