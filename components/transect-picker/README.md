# Transect Picker

**Estuary Archive · 03 / Survey**

Choose fictional stations in an ordered route: each selection changes the actual connected map path.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/transect-picker/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/transect-picker/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/transect-picker/index.js)

## Why this is a control, not a static card

Activate a map station or its equivalent text button. A selected station toggles off without changing the order of remaining stations. Clear empties the selection. Native buttons support keyboard activation.

The SVG route polyline follows the exact ordered station coordinates. Each equivalent button exposes its current pressed state, a textual summary announces route order, and the readout shows the actual selected count.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./transect-picker/index.js"></script>
<ea-transect-picker name="observation"></ea-transect-picker>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/transect-picker/index.js"></script>
<ea-transect-picker name="observation"></ea-transect-picker>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `stations` | `('A'|'B'|'C'|'D')[]` | Ordered, unique known keys | [] |

```json
{"stations":[]}
```

Only disabled is observed; supply initial stations via value after connection. Form reset clears the route. Non-array input becomes empty. Unknown IDs are removed and duplicates deduplicated in first-occurrence order; getter returns a copied array.

### Listen to committed state

```js
const control = document.querySelector("ea-transect-picker");
await customElements.whenDefined("ea-transect-picker");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

User toggle and clear actions emit input/change via the Instrument commit path. Programmatic value writes are silent. There is one ordered state, not independent visual selection flags.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Hosted tests select C then A, assert actual polyline points 190,109 43,115, remove C, check reset and independent form state.

Assign {stations:["A","X","A","B"]}; result is ["A","B"]. Empty input produces no route points. The map is fictional and has no geographic coordinates, live routing or GPS.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
