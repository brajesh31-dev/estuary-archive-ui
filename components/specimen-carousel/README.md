# Specimen Carousel

**Estuary Archive · 05 / Classification**

Select a specimen using a rotating textured wheel or direct classification buttons. Seal selection explicitly freezes the local editing controls.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/specimen-carousel/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/specimen-carousel/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/specimen-carousel/index.js)

## Why this is a control, not a static card

Previous and Next rotate circularly through the four distinct materials. Direct buttons choose a keyed material. Seal selection disables both directional and material selection controls; Unseal selection re-enables them. Disabled suppresses all controls.

Original code-native wheel sectors have different physical textures. A shortest-path sector rotation follows the actual key. Sealed status and button availability derive from locked, and pressed states continue to identify selected material without motion.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./specimen-carousel/index.js"></script>
<ea-specimen-carousel selected="silt" name="observation"></ea-specimen-carousel>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/specimen-carousel/index.js"></script>
<ea-specimen-carousel selected="silt" name="observation"></ea-specimen-carousel>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `selected` | `'silt'\|'sand'\|'shell'\|'algae'` | One known material key | silt |
| `locked` | `boolean` | True only when sealed or literal true assigned | false |

```json
{"selected":"silt","locked":false}
```

selected and locked are observed attributes. locked and disabled use Boolean attribute presence. Invalid selected keys fall back to silt. A programmatic object sets locked only for literal true; external controlled writes are allowed even if local editing is sealed. Reset reads both declared defaults.

### Listen to committed state

```js
const control = document.querySelector("ea-specimen-carousel");
await customElements.whenDefined("ea-specimen-carousel");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

Changed user selection and seal/unseal actions emit composed input/change; getter returns a fresh object. Property and attribute updates are silent. UI locking is not an authorization or physical integrity guarantee.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Hosted tests rotate silt→sand and assert -90deg wheel rotation, seal and check disabled choices, unseal and select shell, verify reset and independent state.

Assign {selected:"unrecognized",locked:1}; state normalizes to silt and false. Sealing is a local UI interlock, not a security credential or immutable legal record.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
