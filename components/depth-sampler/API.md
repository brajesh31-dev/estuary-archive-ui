# Depth Sampler — API and behavioral contract

**Instrument 02 / Collection.** [Live standalone demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/depth-sampler/demo.html) · [Runtime](index.js) · [Declarations](index.d.ts)

## The public interface

Use the `ea-depth-sampler` custom element with one independent ES-module runtime. The source contains its own styles, visual geometry, input processing, normalization and lifecycle. It registers itself once, using the browser Custom Elements registry. It does not import a shared engine or call a remote service.

### State schema

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `depth` | `number` | 0–100, snapped to 5 m increments | 0; gallery declares25 |
| `samples` | `number[]` | Last five finite values in 0–100 range | [] |

Representative initial value in the gallery/demo:

```json
{"depth":25,"samples":[]}
```

### Observed attributes, normalization and reset

depth is observed; its default is 0. The standalone and gallery examples declare 25. Form reset reads depth and clears samples. The setter clamps depth to 0–100 and snaps to a multiple of five. Historical samples accept finite values between0 and100, retain their order and last five entries, and are not independently snapped. Arrays are copied on read.

### Reading and writing the value

Connect the host before writing initial state, because components can initialize their first connected state from declared attributes. The public value getter returns the normalized model; any nested collection is copied. Assign a complete value rather than patch-merging arbitrary fields (unless the caller spreads the current value). Do not access shadow internals as a stable API. Use the typed declaration to constrain caller-owned data.

```js
const control = document.querySelector("ea-depth-sampler");
await customElements.whenDefined("ea-depth-sampler");
control.value={depth:37,samples:[5,15,25]};
const captureHistory=control.value.samples; // depth normalizes to35
```

## Interaction and rendering

Operate the native depth slider with mouse, touch or keyboard. Capture sample commits the current depth; a sixth capture drops the oldest. Clear log empties only samples. Moving the depth does not automatically add a measurement.

The bottle and tether use selected depth to determine vertical position. Every stored value is rendered as a text chip from the real array. Reduced motion removes transitions but still moves the rendered position to the actual depth.

### Edge cases

Assign {depth:140,samples:[-1,5,12.5,20,30,40,50,101]}; depth becomes100 and samples become [12.5,20,30,40,50]. Not a sensor interface or actual underwater measurement.

## Event contract

User slider input, capture or clear actions emit both input and change through the existing Instrument commit path. Setter and attribute updates are silent. Repeated depths in the log are valid; do not treat the log as a set.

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
<script type="module" src="./components/depth-sampler/index.js"></script>
<form id="observation-form">
  <ea-depth-sampler depth="25" name="observation"></ea-depth-sampler>
  <button type="reset">Reset</button>
</form>
```

```js
const encoded = new FormData(document.getElementById("observation-form")).get("observation");
const value = encoded === null ? null : JSON.parse(encoded);
```

Treat serialized form values as untrusted at any application boundary. Browser-local interlocks are interface convenience, not authorization. Use separate server-side validation and application permission checks for real-world effects.

## Verification and limitations

Hosted checks adjust depth25→30, capture [30], clear it, verify value serialization and reset to declared depth25; independent instances retain separate logs.

The hosted QA checks source, strict declarations, browser behavior at 1280, 390 and 320 CSS pixels (including reduced motion), form behavior, and independent instances before Pages deployment. See [testing guide](../../docs/testing.md), [accessibility contract](../../docs/accessibility.md), and [security model](../../docs/security-model.md). The verified source checkpoint contains fictional data only, not real sensor information. Original runtime code is MIT-licensed without external artwork.
