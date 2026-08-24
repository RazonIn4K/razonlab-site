import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = await readFile(
  path.join(repositoryRoot, "creator-hub-proposal.html"),
  "utf8",
);

function attributeValues(name) {
  return [...html.matchAll(new RegExp(`\\s${name}="([^"]*)"`, "g"))].map(
    (match) => match[1],
  );
}

test("keeps the proposal source-only and out of search indexes", () => {
  assert.match(html, /Source-only proposal:/);
  assert.match(html, /<meta name="robots" content="noindex,nofollow">/);
  assert.match(html, /not deployed, not indexed/);
  assert.doesNotMatch(html, /<link rel="canonical"/);
});

test("presents the approved creator identity and retains the evidence lane", () => {
  assert.match(html, /The creator side of David Ortiz/);
  assert.match(html, /Trying to turn powerful tools into actual leverage\./);
  assert.match(html, /rants, experiments, learning, builds, videos, livestreams/);
  assert.match(html, /Some experiments deserve a stricter record\./);
  assert.match(html, /No formal Lab Notes published yet\./);
  assert.match(html, /Razon Live Lab may remain the name of a livestream or recurring show/);
});

test("uses verified or owner-recorded creator destinations and gates X", () => {
  for (const url of [
    "https://www.youtube.com/@razonlab",
    "https://www.instagram.com/razonlab/",
    "https://www.threads.com/@razonlab",
    "https://www.twitch.tv/razonlab",
    "https://davidtiz.com/",
    "https://razonworks.com/",
  ]) {
    assert.ok(attributeValues("href").includes(url), `missing destination: ${url}`);
  }

  assert.match(html, /The final Razon Lab account and handle are being verified/);
  assert.doesNotMatch(html, /https:\/\/x\.com\//);
  assert.doesNotMatch(html, /@Razonapp/);
  assert.doesNotMatch(html, /@davidinfosec07/);
});

test("does not introduce unsupported schedule, income, client, or legal claims", () => {
  for (const forbidden of [
    "Mon-Fri",
    "Monday to Friday",
    "6:00-8:00",
    "every day",
    "guaranteed",
    "made me money",
    "paying clients",
    "RazonWorks LLC",
    "DBA",
    "merchant of record",
    "High Encode Learning LLC",
    "BroadcastEvent",
    "eventSchedule",
    "sameAs",
  ]) {
    assert.equal(
      html.toLowerCase().includes(forbidden.toLowerCase()),
      false,
      `found unsupported assertion: ${forbidden}`,
    );
  }

  assert.match(
    html,
    /does not settle legal, contracting, payment, or entity relationships/,
  );
});

test("preserves accessibility and responsive navigation basics", () => {
  assert.match(html, /class="skip-link" href="#main-content"/);
  assert.match(html, /<nav aria-label="Primary">/);
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert.match(html, /a:focus-visible/);
  assert.match(html, /@media \(max-width:370px\)/);
  assert.match(html, /@media \(prefers-reduced-motion: reduce\)/);

  const ids = attributeValues("id");
  assert.equal(new Set(ids).size, ids.length, "element IDs must be unique");
  assert.equal(attributeValues("alt").length, html.match(/<img\b/g)?.length);
});

test("limits outbound links to the proposal's intended destinations", () => {
  const allowed = new Set([
    "favicon.png",
    "#main-content",
    "#top",
    "#start",
    "#lab-notes",
    "#channels",
    "#relationship",
    "https://www.youtube.com/@razonlab",
    "https://www.instagram.com/razonlab/",
    "https://www.threads.com/@razonlab",
    "https://www.twitch.tv/razonlab",
    "https://davidtiz.com/",
    "https://razonworks.com/",
  ]);

  for (const href of attributeValues("href")) {
    assert.ok(allowed.has(href), `unexpected link destination: ${href}`);
  }
});
