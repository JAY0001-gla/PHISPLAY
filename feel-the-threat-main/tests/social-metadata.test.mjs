import test from "node:test";
import assert from "node:assert/strict";
import { PUBLIC_ROOM_SLUGS, PUBLIC_WING_SLUGS } from "../src/lib/release-policy.ts";
import { socialMeta, SOCIAL_WIDTH, SOCIAL_HEIGHT } from "../src/lib/social-metadata.ts";
import { cards, renderCard, faviconPng } from "../scripts/generate-social.mjs";
test("all public pages have unique social artwork and metadata",()=>{
  const expected=["home","about","resources",...PUBLIC_ROOM_SLUGS.map(s=>"room-"+s),...PUBLIC_WING_SLUGS.map(s=>"wing-"+s)];
  assert.deepEqual(cards.map(c=>c.key).sort(),expected.sort());
  const seen=new Set();
  for(const card of cards){
    const image=renderCard(card);
    assert.deepEqual([...image.subarray(0,8)],[137,80,78,71,13,10,26,10]);
    assert.equal(image.readUInt32BE(16),SOCIAL_WIDTH);
    assert.equal(image.readUInt32BE(20),SOCIAL_HEIGHT);
    const key=image.toString("base64");assert.ok(!seen.has(key));seen.add(key);
    const tags=socialMeta(card.key,card.title,"Description");
    assert.equal(tags.find(t=>t.property==="og:image").content,"https://phisplay.vercel.app/social/"+card.key+".png");
    assert.equal(tags.find(t=>t.name==="twitter:card").content,"summary_large_image");
  }
});

test("search favicon is a 96 pixel square PNG", () => {
  assert.deepEqual([...faviconPng.subarray(0,8)],[137,80,78,71,13,10,26,10]);
  assert.equal(faviconPng.readUInt32BE(16),96);
  assert.equal(faviconPng.readUInt32BE(20),96);
});
