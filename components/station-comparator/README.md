# Station Comparator

**Estuary Archive · 12 / Comparison**

Choose two independent fictional reference station datasets and compare three actual numeric fields plus signed differences.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/station-comparator/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/station-comparator/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/station-comparator/index.js)

## Why this is a control, not a static card

Select each station independently using native select controls. Swap stations exchanges A/B; no other mutation occurs. Keyboard selection relies on native behavior.

Column bar widths use each value divided by fixed reference maxima. Numeric deltas are B−A, formatted to one decimal, and invert when keys swap. Both source labels remain visible.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./station-comparator/index.js"></script>
<ea-station-comparator left="mudflat" right="shelf" name="observation"></ea-station-comparator>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/station-comparator/index.js"></script>
<ea-station-comparator left="mudflat" right="shelf" name="observation"></ea-station-comparator>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `left` | `'mudflat'\|'marsh'\|'channel'\|'shelf'` | Reference A | mudflat |
| `right` | `same key union` | Reference B | shelf |

```json
{"left":"mudflat","right":"shelf"}
```

left/right observed attributes declare independent initial/current keys. Unknown left falls back mudflat and unknown right shelf. Equal left/right is valid. Reset reads both. Fixed synthetic references are Mudflat18.1°C/12.8PSU/33NTU, Marsh17.3/18.4/25, Channel15.7/24.6/14, Shelf13.2/31.7/5.

### Listen to committed state

```js
const control = document.querySelector("ea-station-comparator");
await customElements.whenDefined("ea-station-comparator");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

Changed user selections or a changed swap emit input/change. Programmatic writes are silent; same-key unchanged assignment does not fabricate an event.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Hosted tests select Marsh A, verify17.3°C and−4.1 delta, swap to+4.1, verify forms/reset and independent instances.

Selecting the same station on both sides yields zero differences. Swap identical keys does not fabricate a new state. These are fictional static data records.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
