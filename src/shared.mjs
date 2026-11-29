export const ATTRIBUTION_TEXT = "Powered by SlopTrap";
export const ATTRIBUTION_URL = "https://sloptrap.github.io/";

const TAG_BADGES = {
  "creative-content": "AI · Creative Content",
  "creative-animation": "AI · Film & Art",
  "ai-assisted-creator": "AI · Assisted",
  "slop-documentary": "Slop · Documentary",
  "slop-info-channel": "Slop · Info Channel",
  "slop-news-chyron": "Slop · News Chyron",
  "slop-hijacked-necro": "Slop · Necro Hijack",
  "slop-clone-farm": "Slop · Clone Farm",
  "slop-clip-mill": "Slop · Clip Mill",
  "slop-image-mill": "Slop · Image Mill",
  "slop-funnel-spam": "Slop · Funnel Spam",
  "slop-deceptive-fake": "Slop · Deceptive Fake",
  "slop-general": "AI Slop",
  "human-creator": "Human Creator",
};

/** SSR-safe lazy registration of `<sloptrap-rules-panel>` in browser environments only. */
export async function ensureRulesPanelDefined(loader = () => import("@sloptrap/sdk/ui")) {
  if (typeof window === "undefined" || typeof customElements === "undefined") {
    return false;
  }
  if (!customElements.get("sloptrap-rules-panel")) {
    await loader();
  }
  return true;
}

/** Formats a 3-tier SlopTrap verdict into thumbnail pill badge metadata. */
export function formatVerdictBadge(verdict) {
  if (!verdict || verdict.classification === "clean" || (verdict.action === "allow" && verdict.classification !== "creative_ai")) {
    return null;
  }
  const baseLabel = TAG_BADGES[verdict.channel_tag] || (verdict.classification === "creative_ai" ? "AI · Creative Content" : "AI Slop");
  if (verdict.classification === "creative_ai") {
    return {
      visible: true,
      tone: "emerald",
      dimThumbnail: false,
      label: baseLabel,
    };
  }
  const scorePart = typeof verdict.score === "number" && verdict.score > 0 ? ` · ${Math.round(verdict.score)}` : "";
  return {
    visible: true,
    tone: verdict.action === "warn" ? "amber" : "crimson",
    dimThumbnail: verdict.action === "block",
    label: `${baseLabel}${scorePart}`,
  };
}

/** Builds SSR-safe HTML markup for the settings section with mandatory attribution link. */
export function renderSettingsSectionHtml({ site = "youtube", verifiedOnly = true, registryUrl = "" } = {}) {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const attrs = [
    `site="${esc(site)}"`,
    verifiedOnly ? "verified-only" : "",
    registryUrl ? `registry-url="${esc(registryUrl)}"` : "",
  ].filter(Boolean).join(" ");
  return `<section class="sloptrap-settings-section"><sloptrap-rules-panel ${attrs}></sloptrap-rules-panel><footer class="sloptrap-attribution"><a href="${ATTRIBUTION_URL}" target="_blank" rel="noopener">${ATTRIBUTION_TEXT}</a></footer></section>`;
}
