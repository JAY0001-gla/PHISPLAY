import test from "node:test";
import assert from "node:assert/strict";
import { CREATOR_NAME, CREATOR_ID, CREATOR_PROFILES, CREATOR_SCHEMA, PHISPLAY_LINKEDIN_URL } from "../src/lib/creator-identity.ts";

test("public creator metadata connects the same named person to PhisPlay", () => {
  assert.equal(CREATOR_NAME, "Jay Sharma");
  const graph = CREATOR_SCHEMA["@graph"];
  const person = graph.find((node) => node["@type"] === "Person");
  const website = graph.find((node) => node["@type"] === "WebSite");
  assert.ok(person);
  assert.ok(website);
  assert.equal(person["@type"], "Person");
  assert.equal(person.name, CREATOR_NAME);
  assert.equal(person["@id"], CREATOR_ID);
  assert.deepEqual(person.sameAs, CREATOR_PROFILES.map(({ url }) => url));
  assert.equal(website["@type"], "WebSite");
  assert.equal(website.name, "PhisPlay");
  assert.deepEqual(website.creator, { "@id": CREATOR_ID });
  for (const profile of CREATOR_PROFILES) {
    const url = new URL(profile.url);
    assert.equal(url.protocol, "https:");
    assert.ok(profile.label);
  }
  assert.equal(new Set(person.sameAs).size, person.sameAs.length);
});

test("PhisPlay brand metadata links the website to the official brand and logo", () => {
  const graph = CREATOR_SCHEMA["@graph"];
  for (const type of ["Person", "WebSite", "Brand"]) {
    assert.equal(graph.filter((node) => node["@type"] === type).length, 1);
  }
  const website = graph.find((node) => node["@type"] === "WebSite");
  const brand = graph.find((node) => node["@type"] === "Brand");
  assert.equal(brand.name, "PhisPlay");
  assert.equal(brand.url, "https://phisplay.vercel.app/");
  assert.equal(brand.logo, "https://phisplay.vercel.app/favicon.svg");
  assert.deepEqual(website.about, { "@id": brand["@id"] });
  assert.equal(website.url, brand.url);
  assert.equal(PHISPLAY_LINKEDIN_URL, "https://www.linkedin.com/company/145560202/");
  assert.deepEqual(brand.sameAs, [PHISPLAY_LINKEDIN_URL]);
  assert.ok(!CREATOR_PROFILES.some(({ url }) => url === PHISPLAY_LINKEDIN_URL));
});
