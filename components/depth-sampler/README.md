# Depth Sampler

**Estuary Archive · 02 / Collection**

Lower an illustrated local sample bottle and explicitly record the selected depth in a short rolling log.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/depth-sampler/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/depth-sampler/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/depth-sampler/index.js)

## Why this is a control, not a static card

Operate the native depth slider with mouse, touch or keyboard. Capture sample commits the current depth; a sixth capture drops the oldest. Clear log empties only samples. Moving the depth does not automatically add a measurement.

The bottle and tether use selected depth to determine vertical position. Every stored value is rendered as a text chip from the real array. Reduced motion removes transitions but still moves the rendered position to the actual depth.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./depth-sampler/index.js"></script>
<ea-depth-sampler depth="25" name="observation"></ea-depth-sampler>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/depth-sampler/index.js"></script>
<ea-depth-sampler depth="25" name="observation"></ea-depth-sampler>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `depth` | `number` | 0–100, snapped to 5 m increments | 0; gallery declares25 |
| `samples` | `number[]` | Last five finite values in 0–100 range | [] |

```json
{"depth":25,"samples":[]}
```

depth is observed; its default is 0. The standalone and gallery examples declare 25. Form reset reads depth and clears samples. The setter clamps depth to 0–100 and snaps to a multiple of five. Historical samples accept finite values between0 and100, retain their order and last five entries, and are not independently snapped. Arrays are copied on read.

### Listen to committed state

```js
const control = document.querySelector("ea-depth-sampler");
await customElements.whenDefined("ea-depth-sampler");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

User slider input, capture or clear actions emit both input and change through the existing Instrument commit path. Setter and attribute updates are silent. Repeated depths in the log are valid; do not treat the log as a set.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Hosted checks adjust depth25→30, capture [30], clear it, verify value serialization and reset to declared depth25; independent instances retain separate logs.

Assign {depth:140,samples:[-1,5,12.5,20,30,40,50,101]}; depth becomes100 and samples become [12.5,20,30,40,50]. Not a sensor interface or actual underwater measurement.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
