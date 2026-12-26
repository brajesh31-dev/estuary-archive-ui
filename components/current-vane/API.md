# Current Vane — API and behavioral contract

**Instrument 06 / Vector.** [Live standalone demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/current-vane/demo.html) · [Runtime](index.js) · [Declarations](index.d.ts)

## The public interface

Use the `ea-current-vane` custom element with one independent ES-module runtime. The source contains its own styles, visual geometry, input processing, normalization and lifecycle. It registers itself once, using the browser Custom Elements registry. It does not import a shared engine or call a remote service.

### State schema

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `bearing` | `number` | Integer 0–359 degrees clockwise from north | 45 |
| `speed` | `number` | 0–4 synthetic knots, step0.1 | 1.5 |

Representative initial value in the gallery/demo:

```json
{"bearing":45,"speed":1.5}
```

### Observed attributes, normalization and reset

bearing and speed are observed numeric defaults. Bearing clamps rather than wraps for arbitrary property values, rounding to integer degrees. Speed clamps to0–4 and rounds to one decimal. Missing or invalid values default45 and1.5. Reset reads attributes.

### Reading and writing the value

Connect the host before writing initial state, because components can initialize their first connected state from declared attributes. The public value getter returns the normalized model; any nested collection is copied. Assign a complete value rather than patch-merging arbitrary fields (unless the caller spreads the current value). Do not access shadow internals as a stable API. Use the typed declaration to constrain caller-owned data.

```js
const control = document.querySelector("ea-current-vane");
await customElements.whenDefined("ea-current-vane");
control.value={bearing:270,speed:2.4};
// West, 60% of vector maximum.
control.value={...control.value,speed:0};
```

## Interaction and rendering

Drag the vector rose to set speed from radial distance and bearing from angle. Very near center, speed approaches zero and the prior bearing is preserved. Native sliders provide precise keyboard changes. Still water changes speed to0 without discarding direction.

Vector line/tip use sine/cosine and speed divided by four times instrument radius. Flow traces rotate with bearing and animation pace tracks speed. Zero speed stops flow; reduced motion removes decorative trace animation. Pointer cancellation restores the prior snapshot.

### Edge cases

Assigned bearing720 clamps to359 and speed-2 clamps to0. Direct pointer angle is normalized into valid bearing. The vector is synthetic and not suitable for navigation or hydrodynamic inference.

## Event contract

Changed pointer or native slider input emits input; pointer release or native slider change emits change. Still water emits both for a changed value. Programmatic writes are silent.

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
<script type="module" src="./components/current-vane/index.js"></script>
<form id="observation-form">
  <ea-current-vane bearing="45" speed="1.5" name="observation"></ea-current-vane>
  <button type="reset">Reset</button>
</form>
```

```js
const encoded = new FormData(document.getElementById("observation-form")).get("observation");
const value = encoded === null ? null : JSON.parse(encoded);
```

Treat serialized form values as untrusted at any application boundary. Browser-local interlocks are interface convenience, not authorization. Use separate server-side validation and application permission checks for real-world effects.

## Verification and limitations

Actual hosted polar drag checks bearing≈90, speed≈2 and rendered tip right of center; keyboard adjustment and still-water stop are verified.

The hosted QA checks source, strict declarations, browser behavior at 1280, 390 and 320 CSS pixels (including reduced motion), form behavior, and independent instances before Pages deployment. See [testing guide](../../docs/testing.md), [accessibility contract](../../docs/accessibility.md), and [security model](../../docs/security-model.md). The verified source checkpoint contains fictional data only, not real sensor information. Original runtime code is MIT-licensed without external artwork.
