# NOVA AI Christmas 2026 — integration package

**Launch:** 2026-12-25 00:00:00 IST (Asia/Kolkata), or 2026-12-24 18:30:00 UTC.

## Current status

This GitHub repository is linked to the `nova-uac` Vercel project but its `main` branch has only a README. The current production site is a separate packaged Vercel deployment. **Do not merge this prototype into `main` or redeploy it as-is:** doing so may overwrite the real site and product catalog.

## Included

- `public/launch-gate/index.html`: responsive countdown, red/green/gold animated fireworks, optional user-enabled bursting audio and launch celebration with redirect after release.
- `launch-gate/next-middleware.example.ts`: server-side lockdown example for all app pages, product/model routes, and API endpoints before the launch. The decision uses server time, not visitor time. The example requires integration with your actual production framework.
- `public/openai-business-profile-68ef77a3c845f3efe35935a2745febc67b27d74bf4aad7742f2c11783405c7ab.html`: original verification file, excluded from lockdown.

## Deployment checklist

1. Restore the **entire actual production site's source** to the GitHub repository, or recover the build source from your local development environment.
2. Identify the current framework and its existing middleware/router and integrate the launch gate without replacing other pages.
3. Preserve normal assets and the exact verification-file route. Verify that direct products, models, research, documents and APIs cannot bypass the lock.
4. Preview/test before the release date and test with an injectable server time or unit tests. At the release timestamp, confirm the lock lifts and all original routes work.
5. Verify the linked Vercel production project, inspect build and runtime logs, and publish only the complete site.

Audio cannot burst automatically in browsers that prohibit autoplay before user interaction. The Enable Sound button activates it.

This branch alone does **not** lock the live site.
