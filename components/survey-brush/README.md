# Survey Brush

**Estuary Archive · 04 / Profiling**

Select an interval from a synthetic 0–12 km profile by dragging two non-crossing endpoints. Chart selection, range length and mean signal update together.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/survey-brush/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/survey-brush/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/survey-brush/index.js)

## Why this is a control, not a static card

Drag the nearest brass endpoint on the chart. Pointer capture tracks horizontal motion in calibrated plot coordinates. Labeled native sliders provide equivalent keyboard access. Pointer cancel restores the initial snapshot silently.

The profile samples a deterministic synthetic signal every tenth kilometre. Shaded interval width equals end minus start on the chart scale; handle positions use the same mapping. Mean is calculated from inclusive samples in the selected range.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./survey-brush/index.js"></script>
<ea-survey-brush start="3" end="9" name="observation"></ea-survey-brush>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/survey-brush/index.js"></script>
<ea-survey-brush start="3" end="9" name="observation"></ea-survey-brush>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `start` | `number` | 0–12 km, step 0.5, not greater than end | 3 |
| `end` | `number` | 0–12 km, step 0.5, not less than start | 9 |

```json
{"start":3,"end":9}
```

start and end establish observed initial values. Programmatic assignment clamps and quantizes both fields and sorts them so start ≤ end. Individual user moves stop at the other endpoint rather than swapping handles. A zero-width interval is valid. Missing or malformed start/end fall back3/9. Reset reads both attributes.

### Listen to committed state

```js
const control = document.querySelector("ea-survey-brush");
await customElements.whenDefined("ea-survey-brush");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

Changed pointer or slider movement emits input; releasing a changed pointer gesture or native slider change emits change. Programmatic assignment is silent. Pointercancel restores pre-drag value.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Hosted drag changes start3→5 with end9 and selection width92; Start End key clamps to9; End increment extends to9.5; forms and independent instances are checked.

Moving Start to End clamps Start at current End without swapping handles. A zero-width interval still yields a point-sample mean. Synthetic signal is not measured field data.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
