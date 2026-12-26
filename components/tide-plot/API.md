# Tide Plot — API and behavioral contract

**Instrument 01 / Observation.** [Live standalone demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/tide-plot/demo.html) · [Runtime](index.js) · [Declarations](index.d.ts)

## The public interface

Use the `ea-tide-plot` custom element with one independent ES-module runtime. The source contains its own styles, visual geometry, input processing, normalization and lifecycle. It registers itself once, using the browser Custom Elements registry. It does not import a shared engine or call a remote service.

### State schema

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `hour` | `number` | 0–24, quarter-hour increments | 6 |
| `range` | `number` | 0.5–4.0 synthetic metres, 0.1 increments | 2.4 |

Representative initial value in the gallery/demo:

```json
{"hour":6,"range":2.4}
```

### Observed attributes, normalization and reset

hour and range are observed numeric attributes; both establish reset defaults and can update their corresponding fields while connected. Missing, blank or non-finite values use the defaults. Hour clamps and rounds to a quarter hour, range to one decimal, with a fresh two-field value object.

### Reading and writing the value

Connect the host before writing initial state, because components can initialize their first connected state from declared attributes. The public value getter returns the normalized model; any nested collection is copied. Assign a complete value rather than patch-merging arbitrary fields (unless the caller spreads the current value). Do not access shadow internals as a stable API. Use the typed declaration to constrain caller-owned data.

```js
const control = document.querySelector("ea-tide-plot");
await customElements.whenDefined("ea-tide-plot");
control.value = {hour:13.25,range:3.1};
const snapshot=control.value;
snapshot.hour=2; // does not mutate control.value
```

## Interaction and rendering

Use the native hour slider or click the visible SVG chart to select the time. Arrow keys move a quarter hour; Home and End choose 00:00 or 24:00. The range slider modifies amplitude. These controls modify the actual synthetic calculation rather than scaling an image.

The trace samples 97 points from a simple periodic synthetic formula. Marker, cursor, height readout and rising/falling label all derive from the normalized time and range. Changing range recalculates the waveform and selected height.

### Edge cases

Assign {hour:27,range:0.2}; the normalized state is {hour:24,range:0.5}. This is an illustrative trace, not astronomical data, a time-zone aware prediction or a navigation aid.

## Event contract

Each user slider input or chart click calls the original Instrument commit path, emitting both bubbling/composed input and change events. Property and attribute writes are silent. Event listeners should read the host value; no Event.detail payload is defined.

Public state events are standard Event objects dispatched by the host, with both bubbling and composed enabled. Read the host's current value. No undocumented Event.detail value or event count is promised across interaction styles.

```js
control.addEventListener("change", event => {
  const normalizedValue = event.target.value;
  // Validate again in the application before persisting.
});
```

## Forms, lifecycle and disabled state

The element supports native FormData using ElementInternals and the host name attribute. A disabled attribute (presence, not the string 'true') or a disabled ancestor fieldset excludes the element from form submission and suppresses interactive actions. Native reset restores declared defaults rather than manipulating shadow nodes. Restoring history state uses the component's own normalizer. Programmatic value assignment remains available to controlled integrations.

```html
<script type="module" src="./components/tide-plot/index.js"></script>
<form id="observation-form">
  <ea-tide-plot hour="6" range="2.4" name="observation"></ea-tide-plot>
  <button type="reset">Reset</button>
</form>
```

```js
const encoded = new FormData(document.getElementById("observation-form")).get("observation");
const value = encoded === null ? null : JSON.parse(encoded);
```

Treat serialized form values as untrusted at any application boundary. Browser-local interlocks are interface convenience, not authorization. Use separate server-side validation and application permission checks for real-world effects.

## Verification and limitations

Host tests update waveform and displayed time with keyboard operation, decode the chart, and verify form defaults/reset/disabled and separate instances.

The hosted QA checks source, strict declarations, browser behavior at 1280, 390 and 320 CSS pixels (including reduced motion), form behavior, and independent instances before Pages deployment. See [testing guide](../../docs/testing.md), [accessibility contract](../../docs/accessibility.md), and [security model](../../docs/security-model.md). The verified source checkpoint contains fictional data only, not real sensor information. Original runtime code is MIT-licensed without external artwork.
