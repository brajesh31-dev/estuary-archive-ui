# Bubble Level — API and behavioral contract

**Instrument 13 / Calibration.** [Live standalone demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/bubble-level/demo.html) · [Runtime](index.js) · [Declarations](index.d.ts)

## The public interface

Use the `ea-bubble-level` custom element with one independent ES-module runtime. The source contains its own styles, visual geometry, input processing, normalization and lifecycle. It registers itself once, using the browser Custom Elements registry. It does not import a shared engine or call a remote service.

### State schema

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `x` | `number` | Raw X tilt −12…12, step0.1 | 3 |
| `y` | `number` | Raw Y tilt −12…12, step0.1 | −2 |
| `zeroX` | `number` | X reference −12…12, step0.1 | 0 |
| `zeroY` | `number` | Y reference −12…12, step0.1 | 0 |

Representative initial value in the gallery/demo:

```json
{"x":3,"y":-2,"zeroX":0,"zeroY":0}
```

### Observed attributes, normalization and reset

x/y are observed defaults. Reference values come from value, not an attribute. All axes and zero references clamp to−12…12, quantize to0.1; missing raw defaults3/−2, missing references0. Reset restores raw attributes and both zero references0.

### Reading and writing the value

Connect the host before writing initial state, because components can initialize their first connected state from declared attributes. The public value getter returns the normalized model; any nested collection is copied. Assign a complete value rather than patch-merging arbitrary fields (unless the caller spreads the current value). Do not access shadow internals as a stable API. Use the typed declaration to constrain caller-owned data.

```js
const control = document.querySelector("ea-bubble-level");
await customElements.whenDefined("ea-bubble-level");
control.value={x:3,y:-2,zeroX:3,zeroY:-2};
// Relative offsets both zero; raw values unchanged.
```

## Interaction and rendering

Drag the vial plane to change both raw axes relative to current reference; native raw X/Y sliders provide precise keyboard changes. Set reference zero stores current raw into zeroX/zeroY. Clear reference resets both zeros to0.

Relative readings are raw minus reference, rounded0.1. Visual bubble position caps radius at12 to fit vial but textual offsets retain actual relative values. Magnitude below0.3 yields ZERO indication. Reduced motion removes transitions.

### Edge cases

Raw−12, reference+12 produces relative−24. Visual position stays within dial, but textual offset is not falsely clamped. Not a calibrated precision instrument.

## Event contract

Changed pointer/range input emits input, completed drag/native change emits change. Tare/clear are discrete value commits; pointer cancellation restores snapshot. Property writes silent.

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
<script type="module" src="./components/bubble-level/index.js"></script>
<form id="observation-form">
  <ea-bubble-level x="3" y="-2" name="observation"></ea-bubble-level>
  <button type="reset">Reset</button>
</form>
```

```js
const encoded = new FormData(document.getElementById("observation-form")).get("observation");
const value = encoded === null ? null : JSON.parse(encoded);
```

Treat serialized form values as untrusted at any application boundary. Browser-local interlocks are interface convenience, not authorization. Use separate server-side validation and application permission checks for real-world effects.

## Verification and limitations

Hosted tests tare preserves raw values, X increment produces0.1 relative, clear reference restores absolute3.1, actual direct drag and form reset.

The hosted QA checks source, strict declarations, browser behavior at 1280, 390 and 320 CSS pixels (including reduced motion), form behavior, and independent instances before Pages deployment. See [testing guide](../../docs/testing.md), [accessibility contract](../../docs/accessibility.md), and [security model](../../docs/security-model.md). The verified source checkpoint contains fictional data only, not real sensor information. Original runtime code is MIT-licensed without external artwork.
