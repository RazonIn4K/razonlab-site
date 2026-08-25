# AGENTS.md

This file guides agents and contributors working in the standalone Razon Lab repository.

## Repository role

Razon Lab is a pseudonymous, English-first creator and media identity for candid technical notes,
working builds, demonstrations, videos, livestreams, experiments, and lessons learned in public.
Formal Lab Notes are one stricter evidence lane inside that broader creator workbench; they do not
define every post.

This source role follows `RazonIn4K/razonworks` ADR 0048. Issue `#160` still tracks unresolved legal,
payment, provider, domain, and organizational questions. Content-role approval does not classify a
legal entity, employer, parent, subsidiary, DBA, contracting party, payment recipient, merchant, or
domain owner.

Read [docs/BRAND-BOUNDARY.md](docs/BRAND-BOUNDARY.md) before changing content, links, hosting, or
migration plans.

## Current source layout

```text
index.html          Current standalone creator-workbench candidate: metadata,
                    structured data, CSS, visible copy, and navigation.
favicon.png         Current logo and favicon asset.
og-creator-v2.png   Active candidate social card for the creator-workbench source.
og.png              Prior evidence-led social card retained for provenance only.
robots.txt          Public crawler policy and canonical sitemap pointer.
sitemap.xml         One-entry sitemap for the standalone canonical URL.
README.md           Repository status, source files, and change-control boundary.
```

There is no package manifest or build step. Do not add a framework merely to change this static
source.

## Public identity and link boundary

- `Razon Lab` is the only public personal identifier used by this candidate.
- YouTube, Twitch, and `https://x.com/Razonapp` are creator destinations whose current URL and
  public identity have bounded evidence. A link promises no cadence or availability.
- Instagram and Threads are omitted because their current public profiles are not pseudonymous.
  Do not restore either runtime link until its visible profile is made pseudonymous and reverified.
- RazonWorks may receive a neutral business-intent handoff. Do not infer or publish a legal,
  ownership, payment, contracting, employment, domain, or organizational relationship from it.
- Do not add personal portfolio links, private contact details, broad sibling directories, or
  commercial controls.

One complete artifact has one canonical owner. Other properties may publish a distinct summary and
link only after the destination and public claim have been reviewed.

## Creator and evidence lanes

Field notes, videos, rants, and build logs may be first person, candid, curious, and honest about
uncertainty. They must not imply that an observation is a reproduced result, advice, or supported
client claim.

A Formal Lab Note should record the fields that apply:

- date and status;
- question or hypothesis;
- environment, versions, and relevant configuration;
- protocol or method;
- observed or reproduced result;
- evidence status and source links;
- limitations and unresolved uncertainty;
- sanitized artifacts or reproduction steps;
- next test.

Use evidence-safe terms such as `observed`, `reproduced`, `inferred`, and `unverified`. Do not invent
experiments, clients, outcomes, metrics, security impact, production status, schedules, or audience
claims. Never publish secrets, customer data, private provider output, credentials, recordings, or
unsafe reproduction material.

## Current source-only boundary

The creator-workbench promotion changes repository source only. It preserves
`https://razonlab.com/` as the source canonical and updates its versioned candidate social card. It
does not prove that the candidate is hosted, deployed, merged, publicly reachable, or connected to
a provider.

Do not perform or claim any of the following without a separate, current operator instruction:

- deploy or connect the repository to a hosting provider;
- change DNS, redirects, analytics, account settings, or provider configuration;
- delete or archive preserved source or assets;
- claim a posting or livestream schedule;
- claim that a replacement destination is live.

## Safe change order

1. Add or update the bounded source work packet and failing-oriented assertions.
2. Change creator copy, metadata, destinations, or assets without weakening identity and evidence
   boundaries.
3. Update candidate inventory hashes only after runtime bytes are fixed.
4. Verify metadata, links, accessibility, responsive layouts, discovery files, and privacy-safe
   copy.
5. Propose provider, domain, or deployment effects separately with exact approval and rollback.

## Local validation

For source or inventory changes, review the diff and run:

```bash
node --test tests/creator-hub.test.mjs
node --test tests/*.test.mjs
git diff --check
```

Inspect `index.html` at 320, 390, 768, and 1440 CSS pixels when runtime presentation changes. Record
provider, DNS, redirect, and live-domain checks as not run unless they were separately authorized
and observed.
