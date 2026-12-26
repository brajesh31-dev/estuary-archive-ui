# Quadrat Counter

**Estuary Archive · 11 / Spatial coverage**

Mark sixteen independent survey cells and derive exact classification totals and rounded occupied coverage.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/quadrat-counter/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/quadrat-counter/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/quadrat-counter/index.js)

## Why this is a control, not a static card

Select a marking tool (Algae, Shell, Stone or Erase); activate a cell to set its chosen classification. Button labels communicate current state and selected tool. Clear quadrat restores all cells to empty.

Code-native cell glyphs follow each actual key. Counts are computed from the array and rounded coverage = round((16−empty)/16×100). Histogram segment widths derive from the same counts.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./quadrat-counter/index.js"></script>
<ea-quadrat-counter name="observation"></ea-quadrat-counter>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/quadrat-counter/index.js"></script>
<ea-quadrat-counter name="observation"></ea-quadrat-counter>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `cells` | `('empty'\|'algae'\|'shell'\|'stone')[]` | Exactly16 row-major classifications | 16 empty cells |

```json
{"cells":["empty","empty","empty","empty","empty","empty","empty","empty","empty","empty","empty","empty","empty","empty","empty","empty"]}
```

Only disabled is observed. Set value after connection to preload markings. Array is padded/truncated to sixteen; unknown/missing keys become empty. Ordering is row-major A1–A4 through D1–D4. Getter returns a copied array. Form reset clears and selects default Algae tool.

### Listen to committed state

```js
const control = document.querySelector("ea-quadrat-counter");
await customElements.whenDefined("ea-quadrat-counter");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

Changed cell datasets emit input/change. Selecting editing tool alone is presentation state and emits no value event. Programmatic assignments are silent.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Hosted tests mark algae/shell, verify actual cells and coverage13%, erase algae, clear all, reset and independent form values.

Unknown keys normalize to empty. Exactly2 occupied cells yield displayed coverage13% via rounding of12.5. Fictional example, not ecological survey estimation.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
