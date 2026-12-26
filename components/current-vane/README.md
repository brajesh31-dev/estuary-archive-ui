# Current Vane

**Estuary Archive · 06 / Vector**

Set both polar direction and magnitude by moving the brass tip or using two independent native sliders.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/current-vane/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/current-vane/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/current-vane/index.js)

## Why this is a control, not a static card

Drag the vector rose to set speed from radial distance and bearing from angle. Very near center, speed approaches zero and the prior bearing is preserved. Native sliders provide precise keyboard changes. Still water changes speed to0 without discarding direction.

Vector line/tip use sine/cosine and speed divided by four times instrument radius. Flow traces rotate with bearing and animation pace tracks speed. Zero speed stops flow; reduced motion removes decorative trace animation. Pointer cancellation restores the prior snapshot.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./current-vane/index.js"></script>
<ea-current-vane bearing="45" speed="1.5" name="observation"></ea-current-vane>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/current-vane/index.js"></script>
<ea-current-vane bearing="45" speed="1.5" name="observation"></ea-current-vane>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `bearing` | `number` | Integer 0–359 degrees clockwise from north | 45 |
| `speed` | `number` | 0–4 synthetic knots, step0.1 | 1.5 |

```json
{"bearing":45,"speed":1.5}
```

bearing and speed are observed numeric defaults. Bearing clamps rather than wraps for arbitrary property values, rounding to integer degrees. Speed clamps to0–4 and rounds to one decimal. Missing or invalid values default45 and1.5. Reset reads attributes.

### Listen to committed state

```js
const control = document.querySelector("ea-current-vane");
await customElements.whenDefined("ea-current-vane");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

Changed pointer or native slider input emits input; pointer release or native slider change emits change. Still water emits both for a changed value. Programmatic writes are silent.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Actual hosted polar drag checks bearing≈90, speed≈2 and rendered tip right of center; keyboard adjustment and still-water stop are verified.

Assigned bearing720 clamps to359 and speed-2 clamps to0. Direct pointer angle is normalized into valid bearing. The vector is synthetic and not suitable for navigation or hydrodynamic inference.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
