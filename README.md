# SlopTrap Svelte 5 SDK (`@sloptrap/svelte`)

SSR-safe integration of [`@sloptrap/sdk`](https://github.com/FableStream/sloptrap-sdk-javascript) for **Svelte 5** applications. Defers Web Component registration (`<sloptrap-rules-panel>`) to browser mount/hydration, formats 3-tier `clean` / `creative_ai` / `slop` thumbnail badges, and renders the required visible `"Powered by SlopTrap"` attribution link in the settings footer.

## Quick Start

```svelte
<script>
  import { sloptrapPanel, ATTRIBUTION_TEXT, ATTRIBUTION_URL } from "@sloptrap/svelte";
</script>

<section class="sloptrap-settings-section">
  <sloptrap-rules-panel use:sloptrapPanel={{ site: "youtube", verifiedOnly: true }}></sloptrap-rules-panel>
  <footer><a href={ATTRIBUTION_URL} target="_blank" rel="noopener">{ATTRIBUTION_TEXT}</a></footer>
</section>
```

## Attribution & License

See [LICENSE](LICENSE). When your application has a settings page or is a self-hosted site, keep the visible `"Powered by SlopTrap"` link to `https://sloptrap.github.io/` at the bottom of that settings page or site.
