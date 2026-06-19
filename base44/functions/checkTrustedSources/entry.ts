import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    // Validate admin or service-role invocation (automations call without user context)
    let isAdmin = false;
    try {
      const user = await base44.auth.me();
      isAdmin = user?.role === 'admin';
    } catch {
      // No user session — assume called from automation (service role)
      isAdmin = true;
    }

    if (!isAdmin) {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    const sources = await base44.asServiceRole.entities.TrustedSource.list();
    const now = new Date().toISOString();

    let totalChecked = 0;
    let totalLive = 0;
    let totalBroken = 0;
    let totalRedirected = 0;
    let totalAutoHidden = 0;

    for (const source of sources) {
      totalChecked++;
      let status = 'broken';
      let statusCode = 0;

      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);

        const res = await fetch(source.url, {
          method: 'HEAD',
          signal: controller.signal,
          redirect: 'manual',
        });
        clearTimeout(timeout);

        statusCode = res.status;

        if (statusCode >= 200 && statusCode < 300) {
          status = 'live';
          totalLive++;
        } else if (statusCode === 301 || statusCode === 302) {
          status = 'redirected';
          totalRedirected++;

          // Log warning for redirected sources
          await base44.asServiceRole.entities.SystemHealthLog.create({
            agent_type: 'content_integrity',
            status: 'warning',
            message: `Source redirected (${statusCode}): ${source.name}`,
            affected_item: source.url,
            auto_actioned: false,
            run_date: now,
          });
        } else {
          status = 'broken';
          totalBroken++;
        }
      } catch {
        status = 'broken';
        totalBroken++;
      }

      const updateData = {
        health_status: status,
        last_checked: now,
      };

      // Auto-hide broken sources if configured
      if (status === 'broken' && source.auto_hidden !== false) {
        updateData.is_active = false;
        updateData.auto_hidden = true;
        totalAutoHidden++;
      }

      await base44.asServiceRole.entities.TrustedSource.update(source.id, updateData);
    }

    // Summary log
    const summary = `Content Integrity Check: ${totalChecked} checked — ${totalLive} live, ${totalRedirected} redirected, ${totalBroken} broken, ${totalAutoHidden} auto-hidden.`;

    await base44.asServiceRole.entities.SystemHealthLog.create({
      agent_type: 'content_integrity',
      status: totalBroken > 0 ? 'warning' : 'ok',
      message: summary,
      auto_actioned: totalAutoHidden > 0,
      run_date: now,
    });

    return Response.json({
      success: true,
      checked: totalChecked,
      live: totalLive,
      redirected: totalRedirected,
      broken: totalBroken,
      auto_hidden: totalAutoHidden,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});