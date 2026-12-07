import test from "node:test";
import assert from "node:assert/strict";
import { PUBLIC_ROOM_SLUGS, PUBLIC_WING_SLUGS } from "../src/lib/release-policy.ts";
import { ROOM_SEARCH, WING_SEARCH, searchPage, searchSchema } from "../src/lib/search-metadata.ts";

test("every public room and wing has unique, relevant search metadata", () => {
  for (const [kind, slugs, entries] of [["a", PUBLIC_ROOM_SLUGS, ROOM_SEARCH], ["c", PUBLIC_WING_SLUGS, WING_SEARCH]]) {
    assert.deepEqual(Object.keys(entries).sort(), [...slugs].sort());
    const pages = slugs.map(slug => searchPage(slug, "", "", kind));
    assert.equal(new Set(pages.map(page => page.title)).size, slugs.length);
    assert.equal(new Set(pages.map(page => page.description)).size, slugs.length);
    for (const page of pages) {
      assert.ok(page.title.endsWith(" | PhisPlay"));
      assert.ok(page.description.length >= 70 && page.description.length <= 180);
      assert.ok(page.url.startsWith("https://phisplay.vercel.app/" + kind + "/"));
    }
  }
});
test("room breadcrumb and canonical metadata agree", () => {
  const page = searchPage("digital-arrest", "", "", "a");
  const [web, breadcrumbs] = searchSchema(page, { name: "Social Engineering Wing", slug: "social-engineering" })["@graph"];
  assert.equal(web.url, page.url);
  assert.equal(web.breadcrumb["@id"], breadcrumbs["@id"]);
  assert.deepEqual(breadcrumbs.itemListElement.map(item => item.item), ["https://phisplay.vercel.app/", "https://phisplay.vercel.app/c/social-engineering", page.url]);
  assert.deepEqual(breadcrumbs.itemListElement.map(item => item.position), [1, 2, 3]);
});
