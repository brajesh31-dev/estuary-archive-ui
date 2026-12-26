# Field Timer

**Estuary Archive · 14 / Timing**

A browser-local countdown with actual monotonic elapsed time, pause/resume, reset and a completion event.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/field-timer/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/field-timer/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/field-timer/index.js)

## Why this is a control, not a static card

Choose a10/20/30-second preset or duration slider, then Start/Pause/Resume/Reset. Duration selection is disabled while running. Start again restarts completed duration. Form reset restores declared default. Internal monotonic deadline and exact milliseconds preserve partial elapsed time across pauses.

Sweep ring, text and READY/RUNNING/PAUSED/COMPLETE status derive from actual elapsed state. Display uses ceiling seconds; browser callback cadence is not trusted as wall-clock truth. Background throttling may delay the visible tick, but elapsed time is derived from deadline.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./field-timer/index.js"></script>
<ea-field-timer duration="20" name="observation"></ea-field-timer>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/field-timer/index.js"></script>
<ea-field-timer duration="20" name="observation"></ea-field-timer>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `duration` | `number` | Integer seconds5–60 | 20 |
| `remaining` | `number` | Integer displayed seconds0–duration | duration |
| `running` | `boolean` | True only during active local countdown | false |
| `complete` | `boolean` | True when remaining is0 | false |

```json
{"duration":20,"remaining":20,"running":false,"complete":false}
```

duration observed attribute establishes current/reset duration. Duration rounds/clamps5–60, remaining rounds/clamps0–duration; invalid remaining defaults to duration. Programmatic snapshots always restore paused (running:false) and derive complete from remaining===0. Disabled/disconnected pauses and clears active interval.

### Listen to committed state

```js
const control = document.querySelector("ea-field-timer");
await customElements.whenDefined("ea-field-timer");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

User start/pause/reset/change emits input/change; elapsed ticks emit input when displayed seconds change. Completion emits input/change and composed complete. Property assignment silent.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Hosted tests actual10-second start, elapsed tick, pause stable, resume elapsed, reset, and real5-second completion event. Forms/reset/disabled independent instance checks retained.

Duration60 displays01:00. Remaining0 restores complete. Fractional elapsed milliseconds survive pause/resume internally. No guaranteed timing across page reload, process/device suspension or safety-critical tasks.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
