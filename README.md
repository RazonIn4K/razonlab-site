# Razon Lab standalone source

This repository contains the static source candidate for Razon Lab: an English-first, pseudonymous
creator workbench for technical field notes, build logs, media, and experiments. Formal Lab Notes
remain one stricter evidence lane for claims that require an inspectable method, limitations, and
artifacts.

The current branch promotes that accepted content direction into `index.html`, adds a versioned
creator social card, and keeps verified creator destinations together without promising a posting
or livestream schedule. These are source changes only. No hosting, deployment, domain, DNS,
redirect, account, analytics, or provider state is changed or proven here.

## Brand role

- **Audience:** people following candid technical learning, builds, media, and experiments.
- **Job:** learn with Razon Lab as tools and systems are tested and built in public.
- **Proof:** creator reflection and working artifacts for ordinary posts; an explicit evidence
  contract for Formal Lab Notes.
- **Voice:** first person, direct, curious, and clear about mistakes and uncertainty.
- **Not represented here:** personal legal identity, commercial intake, curriculum, private
  material, or unsupported results.

RazonWorks appears only as a neutral business-intent destination. Its presence does not classify a
legal, ownership, payment, contracting, employment, domain, or organizational relationship. Those
questions remain outside this source packet.

## Files

- `index.html`: the standalone creator-workbench source, including metadata, minimal structured
  data, inline CSS, visible copy, and bounded navigation.
- `favicon.png`: current logo and favicon.
- `og-creator-v2.png`: 1200 × 630 creator-workbench social image generated for this source packet.
  It contains no person, private data, customer material, third-party media, or identity claim.
- `og.png`: prior evidence-led social card retained for source provenance; it is not referenced by
  current metadata.
- `robots.txt`: crawler policy with one canonical sitemap reference.
- `sitemap.xml`: one-entry sitemap containing only `https://razonlab.com/`.
- `docs/BRAND-BOUNDARY.md`: creator, evidence, privacy, and cross-property guardrails.
- `docs/migration/standalone-source-inventory.json`: preserved legacy hashes, current candidate
  runtime hashes, artifact dispositions, and bounded destination evidence.
- `tests/creator-hub.test.mjs`: English-first, privacy, lane, destination, and social-card contract.
- `tests/source-boundary.test.mjs`: broader metadata, schema, claim, link, and accessibility guards.
- `tests/migration-inventory.test.mjs`: preserved and candidate source integrity checks.
- `tests/discovery-files.test.mjs`: canonical crawler and sitemap checks.

## Bounded creator destinations

The candidate links below establish a destination and displayed public identity only. They do not
verify a future post, stream, cadence, availability, audience, or earnings claim.

- YouTube: `https://www.youtube.com/@razonlab`
- Twitch: `https://www.twitch.tv/razonlab`
- X: `https://x.com/Razonapp` (`@Razonapp`; authenticated owner readback recorded August 24, 2026)
- RazonWorks: `https://razonworks.com/` (neutral business-intent handoff)

Instagram and Threads are deliberately omitted from the candidate. Their current public profiles
are not pseudonymous, so neither destination may return to runtime source until its visible profile
is made pseudonymous and independently reverified.

## Source status and change control

`https://razonlab.com/` remains the standalone source canonical. The repository has not verified
that the current candidate is deployed there or that a provider is connected to this branch. Do
not describe this source as live merely because its metadata or sitemap names the canonical URL.

Do not deploy, connect Git, change hosting settings, alter DNS, configure redirects, edit accounts,
or remove preserved source without a separate, current operator instruction.

## Validation

```bash
node --test tests/creator-hub.test.mjs
node --test tests/*.test.mjs
git diff --check
```

Inspect `index.html` at 320, 390, 768, and 1440 CSS pixels before publication. Provider, DNS,
redirect, and live-domain state remain separately unverified.
