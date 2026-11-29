import { ATTRIBUTION_TEXT, ATTRIBUTION_URL, ensureRulesPanelDefined, formatVerdictBadge, renderSettingsSectionHtml } from "./shared.mjs";

export { ATTRIBUTION_TEXT, ATTRIBUTION_URL, ensureRulesPanelDefined, formatVerdictBadge, renderSettingsSectionHtml };

/**
 * Svelte action (`use:sloptrapPanel={{ site: "youtube", verifiedOnly: true }}`) that SSR-safely
 * registers `<sloptrap-rules-panel>` and forwards custom events.
 */
export function sloptrapPanel(node, params = {}) {
  let activeParams = params;
  const applyAttrs = next => {
    if (!node || typeof node.setAttribute !== "function") return;
    node.setAttribute("site", next.site || "youtube");
    if (next.verifiedOnly !== false) node.setAttribute("verified-only", "");
    else node.removeAttribute("verified-only");
    if (next.registryUrl) node.setAttribute("registry-url", next.registryUrl);
  };
  applyAttrs(activeParams);
  ensureRulesPanelDefined(activeParams.loader);
  return {
    update(next = {}) {
      activeParams = next;
      applyAttrs(activeParams);
    },
    destroy() {},
  };
}
