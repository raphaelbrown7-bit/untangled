import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

// Triggered by entity automation when DailyIntelligence cycle_stage changes.
// Emails all registered users to inform them of the new cycle and what it means for learning.

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);

        const body = await req.json();
        const newStage = body?.data?.cycle_stage;
        const oldStage = body?.old_data?.cycle_stage;

        // Only act when cycle_stage actually changed
        if (!newStage || newStage === oldStage) {
            return Response.json({ skipped: true, reason: 'No cycle change detected' });
        }

        const STAGE_CONTEXT = {
            infrastructure: {
                label: 'Infrastructure Phase',
                emoji: '🏗️',
                what_it_means: 'Major institutions are building foundations. This is a patient accumulation environment — less noise, more signal.',
                learning_focus: 'Focus on understanding market cycles, risk management, and long-term positioning.',
                recommended_lessons: 'Lessons 1–4: Market Orientation, What Is Crypto, Risk & Protection',
            },
            deployment: {
                label: 'Deployment Phase',
                emoji: '🚀',
                what_it_means: 'Technology is being actively rolled out and adopted. Narratives are strengthening across the ecosystem.',
                learning_focus: 'Prioritise understanding how to execute without emotion and how to manage your profit plan.',
                recommended_lessons: 'Lessons 5–8: Crypto Landscape, Putting It Together, Build Your First Plan, Execute Without Emotion',
            },
            liquidity: {
                label: 'Liquidity Phase',
                emoji: '💧',
                what_it_means: 'Capital is flowing freely. Market sentiment is elevated. Discipline matters most right now.',
                learning_focus: 'Review profit-taking strategies, scam avoidance, and long-term wealth principles.',
                recommended_lessons: 'Lessons 9–12: Manage Profits, Avoid Scams, Think Long-Term, Generational Wealth',
            },
        };

        const context = STAGE_CONTEXT[newStage] || {
            label: newStage,
            emoji: '📊',
            what_it_means: 'The market context has shifted.',
            learning_focus: 'Review your current lessons and stay grounded in your plan.',
            recommended_lessons: 'Continue with your current progress.',
        };

        // Get all users
        const users = await base44.asServiceRole.entities.User.list();

        let sent = 0;
        for (const user of users) {
            if (!user.email) continue;
            try {
                await base44.asServiceRole.integrations.Core.SendEmail({
                    to: user.email,
                    from_name: 'Untangled',
                    subject: `${context.emoji} Market Cycle Update: We're Now in the ${context.label}`,
                    body: `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#070816;font-family:Inter,ui-sans-serif,system-ui,sans-serif;">
  <div style="max-width:580px;margin:0 auto;padding:32px 20px;">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#4c1d95,#1e1040);border-radius:16px;padding:32px 28px;margin-bottom:24px;border:1px solid rgba(139,92,246,0.3);">
      <div style="font-size:11px;font-weight:700;letter-spacing:0.14em;color:rgba(196,181,253,0.7);margin-bottom:12px;">UNTANGLED · MARKET CYCLE UPDATE</div>
      <div style="font-size:36px;margin-bottom:12px;">${context.emoji}</div>
      <h1 style="font-size:22px;font-weight:900;color:white;margin:0 0 8px;line-height:1.25;">The Market Has Shifted</h1>
      <p style="font-size:14px;color:rgba(255,255,255,0.55);margin:0;line-height:1.65;">
        Based on our latest Daily Intelligence, we're now tracking the <strong style="color:#a78bfa;">${context.label}</strong>.
      </p>
    </div>

    <!-- What It Means -->
    <div style="background:rgba(12,10,28,0.9);border:1px solid rgba(139,92,246,0.18);border-radius:14px;padding:22px 24px;margin-bottom:16px;">
      <div style="font-size:10px;font-weight:700;letter-spacing:0.12em;color:rgba(139,92,246,0.65);margin-bottom:10px;text-transform:uppercase;">What This Means</div>
      <p style="font-size:14px;color:rgba(255,255,255,0.72);margin:0;line-height:1.7;">${context.what_it_means}</p>
    </div>

    <!-- Learning Focus -->
    <div style="background:rgba(139,92,246,0.08);border:1px solid rgba(139,92,246,0.22);border-radius:14px;padding:22px 24px;margin-bottom:16px;">
      <div style="font-size:10px;font-weight:700;letter-spacing:0.12em;color:rgba(139,92,246,0.65);margin-bottom:10px;text-transform:uppercase;">Your Learning Focus Right Now</div>
      <p style="font-size:14px;color:rgba(255,255,255,0.72);margin:0 0 12px;line-height:1.7;">${context.learning_focus}</p>
      <div style="background:rgba(255,255,255,0.05);border-radius:8px;padding:10px 14px;">
        <div style="font-size:11px;font-weight:600;color:#a78bfa;margin-bottom:4px;">Recommended</div>
        <div style="font-size:13px;color:rgba(255,255,255,0.55);">${context.recommended_lessons}</div>
      </div>
    </div>

    <!-- CTA -->
    <div style="text-align:center;margin:28px 0;">
      <a href="https://app.untangled.com/ProDashboard#learn" style="display:inline-block;padding:14px 32px;background:linear-gradient(135deg,#7c3aed,#5b21b6);border-radius:10px;color:white;font-weight:700;font-size:14px;text-decoration:none;box-shadow:0 0 24px rgba(124,58,237,0.45);">
        Continue Learning →
      </a>
    </div>

    <!-- Footer -->
    <div style="border-top:1px solid rgba(255,255,255,0.07);padding-top:20px;text-align:center;">
      <p style="font-size:11px;color:rgba(255,255,255,0.22);margin:0;line-height:1.7;">
        Untangled · Financial education without the hype<br>
        This is educational content only. Not financial advice.
      </p>
    </div>

  </div>
</body>
</html>
                    `.trim(),
                });
                sent++;
            } catch (_) {}
        }

        return Response.json({ success: true, cycle_change: `${oldStage} → ${newStage}`, emails_sent: sent });

    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});