# Bubble Level

**Estuary Archive · 13 / Calibration**

Set two-axis raw tilt, capture a local tare reference and read actual relative offsets. Tare never overwrites the raw inputs.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/bubble-level/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/bubble-level/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/bubble-level/index.js)

## Why this is a control, not a static card

Drag the vial plane to change both raw axes relative to current reference; native raw X/Y sliders provide precise keyboard changes. Set reference zero stores current raw into zeroX/zeroY. Clear reference resets both zeros to0.

Relative readings are raw minus reference, rounded0.1. Visual bubble position caps radius at12 to fit vial but textual offsets retain actual relative values. Magnitude below0.3 yields ZERO indication. Reduced motion removes transitions.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./bubble-level/index.js"></script>
<ea-bubble-level x="3" y="-2" name="observation"></ea-bubble-level>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/bubble-level/index.js"></script>
<ea-bubble-level x="3" y="-2" name="observation"></ea-bubble-level>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `x` | `number` | Raw X tilt −12…12, step0.1 | 3 |
| `y` | `number` | Raw Y tilt −12…12, step0.1 | −2 |
| `zeroX` | `number` | X reference −12…12, step0.1 | 0 |
| `zeroY` | `number` | Y reference −12…12, step0.1 | 0 |

```json
{"x":3,"y":-2,"zeroX":0,"zeroY":0}
```

x/y are observed defaults. Reference values come from value, not an attribute. All axes and zero references clamp to−12…12, quantize to0.1; missing raw defaults3/−2, missing references0. Reset restores raw attributes and both zero references0.

### Listen to committed state

```js
const control = document.querySelector("ea-bubble-level");
await customElements.whenDefined("ea-bubble-level");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

Changed pointer/range input emits input, completed drag/native change emits change. Tare/clear are discrete value commits; pointer cancellation restores snapshot. Property writes silent.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Hosted tests tare preserves raw values, X increment produces0.1 relative, clear reference restores absolute3.1, actual direct drag and form reset.

Raw−12, reference+12 produces relative−24. Visual position stays within dial, but textual offset is not falsely clamped. Not a calibrated precision instrument.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
