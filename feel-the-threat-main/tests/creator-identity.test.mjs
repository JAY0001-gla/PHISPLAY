import test from "node:test";
import assert from "node:assert/strict";
import { CREATOR_NAME, CREATOR_ID, CREATOR_PROFILES, CREATOR_SCHEMA } from "../src/lib/creator-identity.ts";

test("public creator metadata connects the same named person to PhisPlay", () => {
  assert.equal(CREATOR_NAME, "Jay Sharma");
  const [person, website] = CREATOR_SCHEMA["@graph"];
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
