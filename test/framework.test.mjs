import test from "node:test";
import assert from "node:assert/strict";
import * as mod from "../src/index.js";

test("@sloptrap/svelte SSR safety, attribution footer, and badge formatting", async () => {
  assert.equal(mod.ATTRIBUTION_TEXT, "Powered by SlopTrap");
  assert.equal(mod.ATTRIBUTION_URL, "https://sloptrap.github.io/");
  assert.equal(await mod.ensureRulesPanelDefined(async () => { throw new Error("must not run on server"); }), false);

  const html = mod.renderSettingsSectionHtml({ site: "youtube", verifiedOnly: true });
  assert.match(html, /<sloptrap-rules-panel site="youtube" verified-only><\/sloptrap-rules-panel>/);
  assert.match(html, /<a href="https:\/\/sloptrap\.github\.io\/" target="_blank" rel="noopener">Powered by SlopTrap<\/a>/);

  const creative = mod.formatVerdictBadge({ classification: "creative_ai", channel_tag: "creative-content", action: "allow" });
  assert.equal(creative.tone, "emerald");
  assert.equal(creative.dimThumbnail, false);

  const slop = mod.formatVerdictBadge({ classification: "slop", channel_tag: "slop-news-chyron", action: "block", score: 89 });
  assert.equal(slop.tone, "crimson");
  assert.equal(slop.dimThumbnail, true);
  assert.equal(slop.label, "Slop · News Chyron · 89");

  const attrs = new Map();
  const fakeNode = {
    setAttribute: (k, v) => attrs.set(k, v),
    removeAttribute: k => attrs.delete(k),
  };
  const action = mod.sloptrapPanel(fakeNode, { site: "pinterest", verifiedOnly: true, loader: async () => {} });
  assert.equal(attrs.get("site"), "pinterest");
  assert.equal(attrs.has("verified-only"), true);
  action.update({ site: "youtube", verifiedOnly: false });
  assert.equal(attrs.get("site"), "youtube");
  assert.equal(attrs.has("verified-only"), false);
});
