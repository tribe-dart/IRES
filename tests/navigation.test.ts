import assert from "node:assert/strict";
import { test } from "node:test";
import {
  campaignLink,
  legacyDestination,
  legacyDestinations,
} from "../src/lib/navigation.ts";

test("all legacy bookmarks preserve campaign attribution and fragment destinations", () => {
  for (const [hash, target] of Object.entries(legacyDestinations)) {
    const destination = new URL(target, "https://iresglobal.com/");
    destination.search = "?utm_source=bookmark";
    assert.equal(
      legacyDestination(`https://iresglobal.com/?utm_source=bookmark${hash}`),
      destination.href,
    );
  }
  assert.equal(
    legacyDestination("https://iresglobal.com/?utm_source=test#top"),
    "/?utm_source=test",
  );
  assert.equal(legacyDestination("https://iresglobal.com/#unknown"), null);
  assert.equal(
    legacyDestination("https://iresglobal.com/index.html?utm_source=old#main"),
    "/?utm_source=old#main",
  );
});

test("campaign links preserve existing parameters and leave external links alone", () => {
  const current = "https://iresglobal.com/?utm_source=mail&utm_campaign=homes";
  assert.equal(
    campaignLink("/contact/?utm_source=existing#main", current),
    "/contact/?utm_source=existing&utm_campaign=homes#main",
  );
  assert.equal(
    campaignLink("https://wa.me/233209669000", current),
    "https://wa.me/233209669000",
  );
  assert.equal(campaignLink("#main", current), "#main");
});
