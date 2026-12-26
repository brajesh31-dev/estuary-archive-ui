# Tide Plot

**Estuary Archive · 01 / Observation**

Scrub a 24-hour synthetic tide trace and independently set its amplitude. The chart and reading are driven by the actual public value, rather than decorative animation.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/tide-plot/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/tide-plot/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/tide-plot/index.js)

## Why this is a control, not a static card

Use the native hour slider or click the visible SVG chart to select the time. Arrow keys move a quarter hour; Home and End choose 00:00 or 24:00. The range slider modifies amplitude. These controls modify the actual synthetic calculation rather than scaling an image.

The trace samples 97 points from a simple periodic synthetic formula. Marker, cursor, height readout and rising/falling label all derive from the normalized time and range. Changing range recalculates the waveform and selected height.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./tide-plot/index.js"></script>
<ea-tide-plot hour="6" range="2.4" name="observation"></ea-tide-plot>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/tide-plot/index.js"></script>
<ea-tide-plot hour="6" range="2.4" name="observation"></ea-tide-plot>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `hour` | `number` | 0–24, quarter-hour increments | 6 |
| `range` | `number` | 0.5–4.0 synthetic metres, 0.1 increments | 2.4 |

```json
{"hour":6,"range":2.4}
```

hour and range are observed numeric attributes; both establish reset defaults and can update their corresponding fields while connected. Missing, blank or non-finite values use the defaults. Hour clamps and rounds to a quarter hour, range to one decimal, with a fresh two-field value object.

### Listen to committed state

```js
const control = document.querySelector("ea-tide-plot");
await customElements.whenDefined("ea-tide-plot");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

Each user slider input or chart click calls the original Instrument commit path, emitting both bubbling/composed input and change events. Property and attribute writes are silent. Event listeners should read the host value; no Event.detail payload is defined.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Host tests update waveform and displayed time with keyboard operation, decode the chart, and verify form defaults/reset/disabled and separate instances.

Assign {hour:27,range:0.2}; the normalized state is {hour:24,range:0.5}. This is an illustrative trace, not astronomical data, a time-zone aware prediction or a navigation aid.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
