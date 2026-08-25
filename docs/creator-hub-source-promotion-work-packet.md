# Razon Lab privacy-safe creator hub — source work packet

## Intended outcome

Promote the reviewed creator-hub direction into the standalone `index.html` source. Present Razon
Lab as an English-first, pseudonymous creator workbench for candid technical notes, builds, and
experiments, while retaining Formal Lab Notes as the stricter evidence lane.

## Non-goals

- No real name, personal portfolio, private contact detail, client material, or legal identity claim.
- No commercial intake, checkout, pricing, service promise, testimonial, or audience metric.
- No posting schedule, livestream availability, unpublished experiment, or invented result.
- No deployment, merge, DNS, redirect, provider, analytics, account, or production mutation.
- No change to the standalone `https://razonlab.com/` canonical.

## Affected source layers

- Runtime source: `index.html` and a versioned social-preview image.
- Governance: `AGENTS.md`, `README.md`, and `docs/BRAND-BOUNDARY.md` reconciled with ADR 0048.
- Verification: creator-hub, source-boundary, discovery, and migration-inventory tests.
- Evidence: `docs/migration/standalone-source-inventory.json` records the new candidate bytes and
  the August 24 authenticated `@Razonapp` readback without claiming future availability.

## Prerequisites and dependency order

1. Keep the preserved legacy revision and its immutable hashes unchanged.
2. Treat ADR 0048 as the accepted content-role authority while preserving unresolved legal,
   payment, provider, and organizational questions.
3. Add failing assertions for a creator-first `index.html`, privacy-safe copy, and the verified X
   destination.
4. Replace the institutional homepage composition with the creator workbench.
5. Update candidate inventory hashes only after the final runtime bytes are fixed.
6. Inspect at 320, 390, 768, and 1440 CSS pixels and test keyboard, links, contrast, and overflow.

## Invariants and failure cases

- `Razon Lab` is the only public personal identifier; the owner name must not appear in metadata,
  visible copy, structured data, image text, alt text, or outbound labels.
- English is the primary publication language. A short Spanish orientation line may remain
  subordinate; it must not turn the page into a duplicated bilingual wall.
- Creator notes, videos, and build logs must not inherit Formal Lab Note evidence status.
- RazonWorks is only a business-intent handoff. The page must not assert a legal, ownership,
  payment, contracting, or organizational relationship.
- Every external destination must have current evidence. A source link does not promise cadence or
  future availability.
- The page must work without JavaScript, retain a skip link and visible focus, avoid horizontal
  scrolling, and honor reduced motion.

## External effects

None. This packet changes source on a review branch only. Deployment and public activation require
a separate operator packet and current approval.

## Acceptance criteria

- `index.html` leads with `Build in public. Keep the receipts.` and clearly separates three lanes:
  field notes, builds, and Formal Lab Notes.
- No real-name match exists in runtime source or project social art.
- YouTube, Twitch, and authenticated `https://x.com/Razonapp` destinations are present without
  schedule claims, alongside the neutral RazonWorks business-intent handoff.
- Instagram and Threads are omitted until each public profile is made pseudonymous and reverified.
- The old evidence-led homepage remains recoverable from Git history and its preserved inventory
  hashes remain unchanged.
- Source tests, diff hygiene, link checks, and responsive browser checks pass.

## Documentation and evidence updates

- Reconcile the standalone repository documents with ADR 0048's creator-workbench role.
- Record the generated social image's provenance and exact project path.
- Record the exact test and browser commands that actually run; do not describe the site as live.

## Rollback

Revert the source commit. No provider, data, domain, or deployment rollback is part of this packet.

## Verification observed on 2026-08-24

- Baseline `node --test tests/creator-hub.test.mjs`: 1 passed and 8 failed before the runtime
  promotion, establishing the intended red assertions.
- Post-change `node --test tests/creator-hub.test.mjs`: 9 of 9 passed.
- Focused `node --test tests/creator-hub.test.mjs tests/source-boundary.test.mjs
  tests/migration-inventory.test.mjs`: 28 of 28 passed after the final focus-ring and inventory-hash
  update.
- Full `node --test tests/*.test.mjs`: 30 of 30 passed.
- `git diff --check`: passed with no diff-hygiene output.
- Coordinating browser review found the composition, responsive behavior, and keyboard path sound.
  Axe reported zero violations at 390 and 1440 CSS pixels after scoped light-surface contrast fixes.
- Final computed-style readback confirmed the 3-pixel light-channel focus ring as `#6f2d1e` against
  `#c3b8a7`, a 5.19:1 contrast ratio. The dark-surface focus treatment remains unchanged.
- No commit, push, deployment, DNS change, provider mutation, or production readback was performed.
- A later public-profile readback superseded the original link set: Instagram and Threads were
  removed because their visible profiles were not pseudonymous. No identifying profile text was
  copied into source evidence.

## Unresolved assumptions

- Hosted `razonlab.com`, Git integration, DNS, and deployment state remain unverified.
- The authenticated X readback proves current control and profile identity only, not future handle
  stability or posting cadence.
- Instagram and Threads remain deferred until each visible public profile is pseudonymous and a new
  readback verifies that boundary.
- Exact live-browser screenshots at 320 and 768 CSS pixels were not independently captured; source
  contract tests cover narrow navigation and reduced-motion behavior, while deployment remains a
  separate owner-gated operation.
