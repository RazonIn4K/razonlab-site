import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = await readFile(path.join(repositoryRoot, "index.html"), "utf8");

function attributeValues(name) {
  return [...html.matchAll(new RegExp(`\\s${name}="([^"]*)"`, "g"))].map(
    (match) => match[1],
  );
}

test("publishes the English-first creator workbench at the standalone canonical", () => {
  assert.match(html, /<html lang="en">/);
  assert.match(html, /Build in public\. Keep the receipts\./);
  assert.match(html, /English-first creator workbench/);
  assert.match(html, /<span[^>]+lang="es"/);
  assert.match(html, /<meta name="robots" content="index,follow,max-image-preview:large">/);
  assert.equal(
    html.match(/<link rel="canonical" href="https:\/\/razonlab\.com\/">/g)?.length,
    1,
  );
});

test("keeps the public creator identity pseudonymous", () => {
  assert.doesNotMatch(html, /\b(?:David|Ortiz|Robert)\b/iu);
  assert.doesNotMatch(html, /davidtiz\.com/iu);
  assert.match(html, /Razon Lab is the public creator identity/);
  assert.match(html, /No guru feed/);
});

test("separates creator lanes from the formal evidence lane", () => {
  for (const lane of ["Field notes", "Build logs", "Formal Lab Notes"]) {
    assert.match(html, new RegExp(`>${lane}<`));
  }

  assert.match(html, /A claim has to earn the stricter format\./);
  assert.match(html, /No formal Lab Notes published yet\./);
  assert.match(html, /does not make every post a proven result/);

  for (const field of ["Question", "Environment", "Method", "Evidence", "Limitations", "Next test"]) {
    assert.match(html, new RegExp(`>${field}<`));
  }
});

test("uses the verified creator destinations without cadence claims", () => {
  for (const url of [
    "https://www.youtube.com/@razonlab",
    "https://www.twitch.tv/razonlab",
    "https://x.com/Razonapp",
    "https://razonworks.com/",
  ]) {
    assert.ok(attributeValues("href").includes(url), `missing destination: ${url}`);
  }

  assert.match(html, /@Razonapp/);
  assert.doesNotMatch(html, /(?:instagram\.com|threads\.com|>Instagram<|>Threads<)/iu);
  assert.match(html, /Each platform controls its own availability and current content\./);
  assert.doesNotMatch(html, /pending account audit/iu);
  assert.doesNotMatch(html, /(?:every|each) (?:day|week)|Mon-Fri|Monday to Friday|6:00-8:00/iu);
});

test("keeps business intent separate from creator content", () => {
  assert.match(html, /Need a business scope instead\?/);
  assert.match(html, /Project and service inquiries belong at RazonWorks/);
  assert.doesNotMatch(html, /price|checkout|buy now|request a consultation/iu);
  assert.doesNotMatch(
    html,
    /(?:owns|parent company|subsidiary|DBA|merchant of record|legal entity)/iu,
  );
});

test("does not introduce unsupported identity, schedule, result, or client claims", () => {
  for (const forbidden of [
    "BroadcastEvent",
    "eventSchedule",
    "sameAs",
    "guaranteed",
    "made me money",
    "paying clients",
    "RazonWorks LLC",
    "customer result",
    "published experiment",
    "formal record available",
  ]) {
    assert.equal(
      html.toLowerCase().includes(forbidden.toLowerCase()),
      false,
      `found unsupported assertion: ${forbidden}`,
    );
  }
});

test("preserves accessibility, responsive navigation, and reduced motion", () => {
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

test("limits outbound links to the intended creator and business destinations", () => {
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
    "og-creator-v2.png",
  ]);

  for (const href of attributeValues("href")) {
    assert.ok(allowed.has(href), `unexpected link destination: ${href}`);
  }
});

test("serves the versioned creator social card at 1200 by 630", async () => {
  const image = await readFile(path.join(repositoryRoot, "og-creator-v2.png"));
  assert.deepEqual([...image.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  assert.match(html, /https:\/\/razonlab\.com\/og-creator-v2\.png/);
});
