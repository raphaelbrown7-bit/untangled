import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { user_email, flag_id, lessons_completed, is_near_upgrade } = await req.json();

    if (!user_email) {
      return Response.json({ error: 'user_email is required' }, { status: 400 });
    }

    // Extract first name from email as fallback
    const emailPrefix = user_email.split('@')[0] || 'there';
    const firstName = emailPrefix.charAt(0).toUpperCase() + emailPrefix.slice(1).replace(/[._]/g, ' ').split(' ')[0];

    const subject = `Your crypto clarity is waiting, ${firstName}`;

    const nearUpgradeBlock = is_near_upgrade
      ? `<tr><td style="padding: 8px 0;">
           <p style="font-size:14px;color:#a855f7;font-style:italic;margin:0;line-height:1.7;">You're actually close to unlocking the full Pro experience.</p>
         </td></tr>`
      : '';

    const body = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="margin:0;padding:0;background-color:#0d0d1a;font-family:'Inter',ui-sans-serif,system-ui,Arial,sans-serif;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" bgcolor="#0d0d1a">
    <tr>
      <td align="center" style="padding:48px 20px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width:560px;">

          <!-- LOGO -->
          <tr>
            <td align="center" style="padding-bottom:32px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="width:34px;height:34px;border-radius:8px;background:linear-gradient(135deg,#8b5cf6,#4c1d95);text-align:center;vertical-align:middle;font-size:14px;font-weight:900;color:white;">U</td>
                  <td style="padding-left:10px;font-size:16px;font-weight:800;color:white;letter-spacing:0.09em;">UNTANGLED</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CARD -->
          <tr>
            <td style="background:#111020;border:1px solid rgba(139,92,246,0.2);border-radius:16px;padding:40px 36px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">

                <tr>
                  <td style="padding-bottom:20px;">
                    <p style="font-size:15px;color:rgba(255,255,255,0.88);line-height:1.8;margin:0;">Hi ${firstName},</p>
                  </td>
                </tr>

                <tr>
                  <td style="padding-bottom:20px;">
                    <p style="font-size:15px;color:rgba(255,255,255,0.68);line-height:1.8;margin:0;">We noticed you haven't been back to Untangled in a while — and that's okay. Markets move, life gets busy.</p>
                  </td>
                </tr>

                <tr>
                  <td style="padding-bottom:24px;">
                    <p style="font-size:15px;color:rgba(255,255,255,0.68);line-height:1.8;margin:0;">But the cycle doesn't pause. And the education you started is still here, exactly where you left it.</p>
                  </td>
                </tr>

                <!-- PROGRESS HIGHLIGHT -->
                <tr>
                  <td style="padding-bottom:28px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background:rgba(139,92,246,0.08);border:1px solid rgba(139,92,246,0.22);border-radius:10px;">
                      <tr>
                        <td style="padding:16px 20px;">
                          <p style="font-size:14px;color:rgba(255,255,255,0.62);margin:0 0 6px;line-height:1.7;">Here's where you were: <strong style="color:#a855f7;">${lessons_completed || 0} lesson${(lessons_completed || 0) !== 1 ? 's' : ''} completed.</strong></p>
                          ${nearUpgradeBlock}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="padding-bottom:36px;">
                    <p style="font-size:15px;color:rgba(255,255,255,0.68);line-height:1.8;margin:0;">No pressure. No urgency. Just a calm reminder that understanding crypto on your terms is still one of the best investments you can make in yourself.</p>
                  </td>
                </tr>

                <!-- CTA -->
                <tr>
                  <td align="center" style="padding-bottom:36px;">
                    <a href="https://app.untangled.finance" style="display:inline-block;padding:14px 40px;background:linear-gradient(135deg,#7c3aed,#5b21b6);border-radius:10px;color:white;font-weight:700;font-size:15px;text-decoration:none;letter-spacing:0.01em;box-shadow:0 4px 24px rgba(124,58,237,0.35);">Continue Learning →</a>
                  </td>
                </tr>

                <!-- SIGN-OFF -->
                <tr>
                  <td>
                    <p style="font-size:14px;color:rgba(255,255,255,0.42);line-height:1.7;margin:0;">— The Untangled Team</p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td align="center" style="padding-top:28px;">
              <p style="font-size:12px;color:rgba(255,255,255,0.22);line-height:1.8;margin:0;">You're receiving this because you signed up for Untangled.<br>You can manage your notification preferences in Settings.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    await base44.asServiceRole.integrations.Core.SendEmail({
      to: user_email,
      subject,
      body,
      from_name: 'Untangled',
    });

    // Mark flag as sent
    if (flag_id) {
      await base44.asServiceRole.entities.UserEngagementFlag.update(flag_id, {
        re_engagement_sent: true,
        re_engagement_sent_date: new Date().toISOString().split('T')[0],
      });
    }

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});