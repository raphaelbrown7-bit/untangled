import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    // Allow admin or automation invocation
    let isAdmin = false;
    try {
      const user = await base44.auth.me();
      isAdmin = user?.role === 'admin';
    } catch {
      isAdmin = true; // automation/service invocation
    }

    if (!isAdmin) {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const today = new Date().toISOString().split('T')[0];
    const todayFormatted = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // Fetch latest report
    const reports = await base44.asServiceRole.entities.DailyOperationsReport.list('-date', 1);
    const report = reports[0] || null;

    const overall = report?.overall_status || 'attention_needed';

    const statusColor = overall === 'all_clear' ? '#22c55e' : overall === 'critical' ? '#ef4444' : '#f59e0b';
    const statusLabel = overall === 'all_clear' ? '✅ All Clear' : overall === 'critical' ? '🔴 Critical' : '⚠️ Attention Needed';
    const statusBg = overall === 'all_clear' ? 'rgba(34,197,94,0.1)' : overall === 'critical' ? 'rgba(239,68,68,0.12)' : 'rgba(245,158,11,0.1)';
    const statusBorder = overall === 'all_clear' ? 'rgba(34,197,94,0.3)' : overall === 'critical' ? 'rgba(239,68,68,0.3)' : 'rgba(245,158,11,0.3)';

    const subject = `Untangled Ops Report — ${today} — ${statusLabel}`;

    const metricBox = (label, value) =>
      `<td style="text-align:center;padding:12px 16px;border-right:1px solid rgba(139,92,246,0.1);">
        <div style="font-size:22px;font-weight:900;color:#c4b5fd;line-height:1;">${value ?? '—'}</div>
        <div style="font-size:11px;color:rgba(255,255,255,0.38);margin-top:4px;">${label}</div>
      </td>`;

    const agentSection = (title, content) => content
      ? `<tr><td style="padding:0 0 20px;">
          <div style="font-size:12px;font-weight:700;color:#a78bfa;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px;">${title}</div>
          <p style="font-size:14px;color:rgba(255,255,255,0.62);line-height:1.75;margin:0;">${content}</p>
         </td></tr>`
      : '';

    const body = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="margin:0;padding:0;background:#0d0d1a;font-family:Inter,ui-sans-serif,Arial,sans-serif;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" bgcolor="#0d0d1a">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width:580px;">

          <!-- LOGO -->
          <tr>
            <td align="center" style="padding-bottom:28px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="width:30px;height:30px;border-radius:7px;background:linear-gradient(135deg,#8b5cf6,#4c1d95);text-align:center;vertical-align:middle;font-size:12px;font-weight:900;color:white;">✦</td>
                  <td style="padding-left:9px;font-size:14px;font-weight:800;color:white;letter-spacing:0.1em;text-transform:uppercase;">Untangled Operations</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- STATUS BANNER -->
          <tr>
            <td style="background:${statusBg};border:1px solid ${statusBorder};border-radius:12px;padding:18px 24px;margin-bottom:20px;text-align:center;">
              <div style="font-size:20px;font-weight:900;color:${statusColor};">${statusLabel}</div>
              <div style="font-size:12px;color:rgba(255,255,255,0.45);margin-top:4px;">${todayFormatted}</div>
            </td>
          </tr>

          <tr><td style="height:20px;"></td></tr>

          <!-- METRICS ROW -->
          <tr>
            <td style="background:#111020;border:1px solid rgba(139,92,246,0.18);border-radius:12px;overflow:hidden;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  ${metricBox('Active Users', report?.users_count)}
                  ${metricBox('Articles', report?.articles_count)}
                  ${metricBox('Broken Links', report?.broken_links_count)}
                  <td style="text-align:center;padding:12px 16px;">
                    <div style="font-size:22px;font-weight:900;color:#c4b5fd;line-height:1;">${report?.emails_sent_count ?? '—'}</div>
                    <div style="font-size:11px;color:rgba(255,255,255,0.38);margin-top:4px;">Emails Sent</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr><td style="height:24px;"></td></tr>

          <!-- AGENT SUMMARIES -->
          <tr>
            <td style="background:#111020;border:1px solid rgba(139,92,246,0.18);border-radius:12px;padding:24px 28px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr><td style="padding-bottom:16px;">
                  <div style="font-size:13px;font-weight:700;color:white;">Agent Summaries</div>
                </td></tr>
                ${agentSection('Content Integrity', report?.content_integrity_summary)}
                ${agentSection('Security & Access', report?.security_summary)}
                ${agentSection('Data Quality', report?.data_quality_summary)}
                ${agentSection('Customer Intelligence', report?.customer_intelligence_summary)}
              </table>
            </td>
          </tr>

          ${report?.recommendations ? `
          <tr><td style="height:20px;"></td></tr>
          <tr>
            <td style="background:rgba(139,92,246,0.07);border:1px solid rgba(139,92,246,0.2);border-radius:12px;padding:20px 24px;">
              <div style="font-size:12px;font-weight:700;color:#a78bfa;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:10px;">Today's Recommendations</div>
              <p style="font-size:14px;color:rgba(255,255,255,0.65);line-height:1.75;margin:0;">${report.recommendations}</p>
            </td>
          </tr>` : ''}

          <!-- FOOTER -->
          <tr>
            <td align="center" style="padding-top:32px;">
              <p style="font-size:11px;color:rgba(255,255,255,0.2);line-height:1.8;margin:0;">
                Untangled Operations Center — automated daily report<br/>
                Generated: ${new Date().toUTCString()}
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    // Send to all admin users (platform only allows sending to registered app users)
    const allUsers = await base44.asServiceRole.entities.User.list();
    const adminUsers = allUsers.filter(u => u.role === 'admin');

    for (const admin of adminUsers) {
      await base44.asServiceRole.integrations.Core.SendEmail({
        to: admin.email,
        subject,
        body,
        from_name: 'Untangled Operations',
      });
    }

    return Response.json({ success: true, subject });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});