# Field Timer — API and behavioral contract

**Instrument 14 / Timing.** [Live standalone demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/field-timer/demo.html) · [Runtime](index.js) · [Declarations](index.d.ts)

## The public interface

Use the `ea-field-timer` custom element with one independent ES-module runtime. The source contains its own styles, visual geometry, input processing, normalization and lifecycle. It registers itself once, using the browser Custom Elements registry. It does not import a shared engine or call a remote service.

### State schema

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `duration` | `number` | Integer seconds5–60 | 20 |
| `remaining` | `number` | Integer displayed seconds0–duration | duration |
| `running` | `boolean` | True only during active local countdown | false |
| `complete` | `boolean` | True when remaining is0 | false |

Representative initial value in the gallery/demo:

```json
{"duration":20,"remaining":20,"running":false,"complete":false}
```

### Observed attributes, normalization and reset

duration observed attribute establishes current/reset duration. Duration rounds/clamps5–60, remaining rounds/clamps0–duration; invalid remaining defaults to duration. Programmatic snapshots always restore paused (running:false) and derive complete from remaining===0. Disabled/disconnected pauses and clears active interval.

### Reading and writing the value

Connect the host before writing initial state, because components can initialize their first connected state from declared attributes. The public value getter returns the normalized model; any nested collection is copied. Assign a complete value rather than patch-merging arbitrary fields (unless the caller spreads the current value). Do not access shadow internals as a stable API. Use the typed declaration to constrain caller-owned data.

```js
const control = document.querySelector("ea-field-timer");
await customElements.whenDefined("ea-field-timer");
control.value={duration:30,remaining:12,running:true,complete:false};
// Restored paused at12 seconds, not auto-started.
control.addEventListener("complete",()=>console.log(control.value));
```

## Interaction and rendering

Choose a10/20/30-second preset or duration slider, then Start/Pause/Resume/Reset. Duration selection is disabled while running. Start again restarts completed duration. Form reset restores declared default. Internal monotonic deadline and exact milliseconds preserve partial elapsed time across pauses.

Sweep ring, text and READY/RUNNING/PAUSED/COMPLETE status derive from actual elapsed state. Display uses ceiling seconds; browser callback cadence is not trusted as wall-clock truth. Background throttling may delay the visible tick, but elapsed time is derived from deadline.

### Edge cases

Duration60 displays01:00. Remaining0 restores complete. Fractional elapsed milliseconds survive pause/resume internally. No guaranteed timing across page reload, process/device suspension or safety-critical tasks.

## Event contract

User start/pause/reset/change emits input/change; elapsed ticks emit input when displayed seconds change. Completion emits input/change and composed complete. Property assignment silent.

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
<script type="module" src="./components/field-timer/index.js"></script>
<form id="observation-form">
  <ea-field-timer duration="20" name="observation"></ea-field-timer>
  <button type="reset">Reset</button>
</form>
```

```js
const encoded = new FormData(document.getElementById("observation-form")).get("observation");
const value = encoded === null ? null : JSON.parse(encoded);
```

Treat serialized form values as untrusted at any application boundary. Browser-local interlocks are interface convenience, not authorization. Use separate server-side validation and application permission checks for real-world effects.

## Verification and limitations

Hosted tests actual10-second start, elapsed tick, pause stable, resume elapsed, reset, and real5-second completion event. Forms/reset/disabled independent instance checks retained.

The hosted QA checks source, strict declarations, browser behavior at 1280, 390 and 320 CSS pixels (including reduced motion), form behavior, and independent instances before Pages deployment. See [testing guide](../../docs/testing.md), [accessibility contract](../../docs/accessibility.md), and [security model](../../docs/security-model.md). The verified source checkpoint contains fictional data only, not real sensor information. Original runtime code is MIT-licensed without external artwork.
