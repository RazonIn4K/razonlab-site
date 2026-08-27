# Architecture

This repository's system map is an [Archify](https://tt-a1i.github.io/archify/) specification.

- Spec: `docs/archify/razonlab-architecture.json`
- Type: architecture (showcase)
- Captured: 2026-08-27

## Summary

Razon Lab is a single-page HTML/CSS evidence ledger with no build step and no API. The recorded Vercel project razonlab-site is not connected for push-to-deploy; Issue #4 tracks authorization and verification of razonlab.com. The ledger links creator channels (YouTube @razonlab, Twitch razonlab, X @Razonapp) and sibling sites that remain classification-neutral pending razonworks#160.

## Regenerate the interactive HTML

Do not commit the generated HTML (~700KB).

```bash
npx -y skills add tt-a1i/archify --skill archify --agent cursor --global --copy --yes
# then, from the Archify package:
node bin/archify.mjs deliver architecture docs/archify/razonlab-architecture.json /tmp/razonlab.html --quality showcase
```
