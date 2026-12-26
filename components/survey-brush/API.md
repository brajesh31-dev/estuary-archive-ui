# Survey Brush — API and behavioral contract

**Instrument 04 / Profiling.** [Live standalone demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/survey-brush/demo.html) · [Runtime](index.js) · [Declarations](index.d.ts)

## The public interface

Use the `ea-survey-brush` custom element with one independent ES-module runtime. The source contains its own styles, visual geometry, input processing, normalization and lifecycle. It registers itself once, using the browser Custom Elements registry. It does not import a shared engine or call a remote service.

### State schema

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `start` | `number` | 0–12 km, step 0.5, not greater than end | 3 |
| `end` | `number` | 0–12 km, step 0.5, not less than start | 9 |

Representative initial value in the gallery/demo:

```json
{"start":3,"end":9}
```

### Observed attributes, normalization and reset

start and end establish observed initial values. Programmatic assignment clamps and quantizes both fields and sorts them so start ≤ end. Individual user moves stop at the other endpoint rather than swapping handles. A zero-width interval is valid. Missing or malformed start/end fall back3/9. Reset reads both attributes.

### Reading and writing the value

Connect the host before writing initial state, because components can initialize their first connected state from declared attributes. The public value getter returns the normalized model; any nested collection is copied. Assign a complete value rather than patch-merging arbitrary fields (unless the caller spreads the current value). Do not access shadow internals as a stable API. Use the typed declaration to constrain caller-owned data.

```js
const control = document.querySelector("ea-survey-brush");
await customElements.whenDefined("ea-survey-brush");
control.value={start:8.5,end:2};
// {start:2,end:8.5}; no crossing in exposed state.
```

## Interaction and rendering

Drag the nearest brass endpoint on the chart. Pointer capture tracks horizontal motion in calibrated plot coordinates. Labeled native sliders provide equivalent keyboard access. Pointer cancel restores the initial snapshot silently.

The profile samples a deterministic synthetic signal every tenth kilometre. Shaded interval width equals end minus start on the chart scale; handle positions use the same mapping. Mean is calculated from inclusive samples in the selected range.

### Edge cases

Moving Start to End clamps Start at current End without swapping handles. A zero-width interval still yields a point-sample mean. Synthetic signal is not measured field data.

## Event contract

Changed pointer or slider movement emits input; releasing a changed pointer gesture or native slider change emits change. Programmatic assignment is silent. Pointercancel restores pre-drag value.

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
<script type="module" src="./components/survey-brush/index.js"></script>
<form id="observation-form">
  <ea-survey-brush start="3" end="9" name="observation"></ea-survey-brush>
  <button type="reset">Reset</button>
</form>
```

```js
const encoded = new FormData(document.getElementById("observation-form")).get("observation");
const value = encoded === null ? null : JSON.parse(encoded);
```

Treat serialized form values as untrusted at any application boundary. Browser-local interlocks are interface convenience, not authorization. Use separate server-side validation and application permission checks for real-world effects.

## Verification and limitations

Hosted drag changes start3→5 with end9 and selection width92; Start End key clamps to9; End increment extends to9.5; forms and independent instances are checked.

The hosted QA checks source, strict declarations, browser behavior at 1280, 390 and 320 CSS pixels (including reduced motion), form behavior, and independent instances before Pages deployment. See [testing guide](../../docs/testing.md), [accessibility contract](../../docs/accessibility.md), and [security model](../../docs/security-model.md). The verified source checkpoint contains fictional data only, not real sensor information. Original runtime code is MIT-licensed without external artwork.
