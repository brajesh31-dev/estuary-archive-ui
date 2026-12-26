# Sediment Strata

**Estuary Archive · 08 / Ordered documentation**

Reorder a fixed 100-cm synthetic sediment record. Cumulative depth boundaries and visual core follow the actual ordered state.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/sediment-strata/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/sediment-strata/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/sediment-strata/index.js)

## Why this is a control, not a static card

Drag a textured core layer onto another layer, or use explicit Move up/down controls. Boundary moves are disabled. Keyboard moves attempt to restore focus to the equivalent available control after rendering. Restore natural order and form reset return complete default order.

Actual order determines visual core segments and cumulative interval labels. Textual names and depths remain available without relying on texture or color.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./sediment-strata/index.js"></script>
<ea-sediment-strata name="observation"></ea-sediment-strata>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/sediment-strata/index.js"></script>
<ea-sediment-strata name="observation"></ea-sediment-strata>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `order` | `('silt'\|'sand'\|'shell'\|'peat')[]` | Complete unique known set, ordered | [silt,sand,shell,peat] |

```json
{"order":["silt","sand","shell","peat"]}
```

Only disabled is observed; use value to initialize order after connection. Invalid IDs and duplicates are removed; missing known keys are appended in natural order. Thickness is fixed: silt26, sand34, shell18, peat22 cm, total100. Getter returns an independent array.

### Listen to committed state

```js
const control = document.querySelector("ea-sediment-strata");
await customElements.whenDefined("ea-sediment-strata");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

A changed user drag/reorder emits input/change; restoring already-default order is silent. Programmatic writes and form reset do not emit user events.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Hosted move Shell up, then drag Peat to the top; assert exact layer order and Fine silt22–48cm, reset and independent forms.

Input ["shell","shell","unknown"] normalizes to [shell,silt,sand,peat]. All four known layers remain present and depth total stays100. No geology inference is represented.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
