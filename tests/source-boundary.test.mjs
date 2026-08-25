import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = await readFile(path.join(repositoryRoot, "index.html"), "utf8");
const governanceText = (
  await Promise.all(
    [
      "index.html",
      "AGENTS.md",
      "README.md",
      "docs/BRAND-BOUNDARY.md",
      "docs/migration/standalone-source-inventory.json",
    ].map((file) => readFile(path.join(repositoryRoot, file), "utf8")),
  )
).join("\n");

function attributeValues(name) {
  return [...html.matchAll(new RegExp(`\\s${name}="([^"]*)"`, "g"))].map(
    (match) => match[1],
  );
}

test("publishes the creator workbench with a distinct Formal Lab Notes lane", () => {
  assert.match(html, /Build in public\. <span>Keep the receipts\.<\/span>/);
  assert.match(html, /messy middle of technical work/);
  assert.match(html, /Three lanes, different proof/);
  assert.match(html, /Field notes/);
  assert.match(html, /Build logs/);
  assert.match(html, /Formal Lab Notes/);
  assert.match(html, /No formal Lab Notes published yet\./);

  for (const field of [
    "Question",
    "Environment",
    "Method",
    "Evidence",
    "Limitations",
    "Next test",
  ]) {
    assert.match(html, new RegExp(`<strong>${field}</strong>`));
  }
});

test("keeps runtime and current governance pseudonymous", () => {
  assert.doesNotMatch(governanceText, /\b(?:David|Ortiz|Robert)\b/iu);
  assert.doesNotMatch(governanceText, /davidtiz\.com/iu);
  assert.doesNotMatch(html, /Person|founder|jobTitle|worksFor|sameAs/u);
  assert.match(governanceText, /pseudonymous/iu);
});

test("removes unsupported broadcast, cadence, contact, and result assertions", () => {
  for (const forbidden of [
    "BroadcastEvent",
    "isLiveBroadcast",
    "eventSchedule",
    "Mon-Fri",
    "6:00-8:00",
    "Monday to Friday",
    "Live on Twitch",
    "mailto:",
    "guaranteed",
    "made me money",
    "paying clients",
    "customer result",
    "formal record available",
  ]) {
    assert.equal(
      html.toLowerCase().includes(forbidden.toLowerCase()),
      false,
      `found unsupported assertion: ${forbidden}`,
    );
  }
});

test("publishes only bounded creator destinations without cadence claims", () => {
  for (const [label, url] of [
    ["YouTube", "https://www.youtube.com/@razonlab"],
    ["Twitch", "https://www.twitch.tv/razonlab"],
    ["X · @Razonapp", "https://x.com/Razonapp"],
  ]) {
    assert.match(html, new RegExp(`<h3>${label}</h3>`));
    assert.ok(attributeValues("href").includes(url), `missing destination: ${url}`);
  }

  assert.doesNotMatch(html, /(?:instagram\.com|threads\.com|>Instagram<|>Threads<)/iu);
  assert.match(html, /Each platform controls its own availability and current content\./);
  assert.match(html, /No fixed publishing or livestream schedule is promised here\./);
});

test("keeps the RazonWorks handoff commercial-free and classification-neutral", () => {
  assert.match(html, /href="https:\/\/razonworks\.com\/"/);
  assert.match(html, /Project and service inquiries belong at RazonWorks\./);
  assert.match(html, /neutral business-intent handoff/);
  assert.match(html, /not a statement about legal, payment, contracting, or organizational relationships/);
  assert.doesNotMatch(html, /checkout|buy now|consultation|service package|testimonial/iu);
});

test("forbids frozen ownership and organizational classifications", () => {
  for (const forbidden of [
    "experimental research arm of RazonWorks",
    "experimental arm of RazonWorks",
    "as part of RazonWorks",
    "RazonWorks owns",
  ]) {
    assert.equal(
      governanceText.toLowerCase().includes(forbidden.toLowerCase()),
      false,
      `frozen governance classification: ${forbidden}`,
    );
  }

  assert.doesNotMatch(
    governanceText,
    /Razon Lab (?:is|operates as|belongs to) (?:a |an |the )?(?:parent company|subsidiary|merchant of record|legal entity)/iu,
  );
});

test("uses minimal, non-duplicated WebSite and WebPage schema", () => {
  const match = html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/);
  assert.ok(match, "JSON-LD block is required");
  const graph = JSON.parse(match[1]);

  assert.deepEqual(
    graph.map((node) => node["@type"]),
    ["WebSite", "WebPage"],
  );
  assert.equal(graph[0].url, "https://razonlab.com/");
  assert.equal(graph[1].isPartOf["@id"], "https://razonlab.com/#website");
  assert.equal(html.match(/<script\b/g)?.length, 1);
});

test("keeps canonical metadata and outbound navigation bounded", () => {
  assert.equal(
    html.match(/<link rel="canonical" href="https:\/\/razonlab\.com\/">/g)?.length,
    1,
  );
  assert.match(html, /<meta property="og:image" content="https:\/\/razonlab\.com\/og-creator-v2\.png">/);
  assert.match(html, /<meta property="og:image:width" content="1200">/);
  assert.match(html, /<meta property="og:image:height" content="630">/);
  assert.match(html, /Razon Lab creator workbench with a notebook, code, and laboratory flask/);

  const allowed = new Set([
    "favicon.png",
    "#main-content",
    "#top",
    "#lanes",
    "#lab-notes",
    "#channels",
    "#boundary",
    "https://razonlab.com/",
    "https://www.youtube.com/@razonlab",
    "https://www.twitch.tv/razonlab",
    "https://x.com/Razonapp",
    "https://razonworks.com/",
  ]);
  for (const href of attributeValues("href")) {
    assert.ok(allowed.has(href), `unexpected link destination: ${href}`);
  }
});

test("preserves accessibility, narrow navigation, and reduced motion", () => {
  assert.match(html, /class="skip-link" href="#main-content"/);
  assert.match(html, /<main id="main-content" tabindex="-1">/);
  assert.match(html, /<nav aria-label="Primary">/);
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert.match(html, /a:focus-visible/);
  assert.match(html, /@media\s*\(max-width:\s*370px\)/);
  assert.match(html, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);

  const ids = attributeValues("id");
  assert.equal(new Set(ids).size, ids.length, "element IDs must be unique");
  assert.equal(attributeValues("alt").length, html.match(/<img\b/g)?.length);
});

test("serves the versioned creator social card at 1200 by 630", async () => {
  const image = await readFile(path.join(repositoryRoot, "og-creator-v2.png"));
  assert.deepEqual([...image.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
});
