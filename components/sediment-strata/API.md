# Sediment Strata — API and behavioral contract

**Instrument 08 / Ordered documentation.** [Live standalone demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/sediment-strata/demo.html) · [Runtime](index.js) · [Declarations](index.d.ts)

## The public interface

Use the `ea-sediment-strata` custom element with one independent ES-module runtime. The source contains its own styles, visual geometry, input processing, normalization and lifecycle. It registers itself once, using the browser Custom Elements registry. It does not import a shared engine or call a remote service.

### State schema

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `order` | `('silt'\|'sand'\|'shell'\|'peat')[]` | Complete unique known set, ordered | [silt,sand,shell,peat] |

Representative initial value in the gallery/demo:

```json
{"order":["silt","sand","shell","peat"]}
```

### Observed attributes, normalization and reset

Only disabled is observed; use value to initialize order after connection. Invalid IDs and duplicates are removed; missing known keys are appended in natural order. Thickness is fixed: silt26, sand34, shell18, peat22 cm, total100. Getter returns an independent array.

### Reading and writing the value

Connect the host before writing initial state, because components can initialize their first connected state from declared attributes. The public value getter returns the normalized model; any nested collection is copied. Assign a complete value rather than patch-merging arbitrary fields (unless the caller spreads the current value). Do not access shadow internals as a stable API. Use the typed declaration to constrain caller-owned data.

```js
const control = document.querySelector("ea-sediment-strata");
await customElements.whenDefined("ea-sediment-strata");
control.value={order:["peat","shell"]};
// Normalized to [peat,shell,silt,sand].
```

## Interaction and rendering

Drag a textured core layer onto another layer, or use explicit Move up/down controls. Boundary moves are disabled. Keyboard moves attempt to restore focus to the equivalent available control after rendering. Restore natural order and form reset return complete default order.

Actual order determines visual core segments and cumulative interval labels. Textual names and depths remain available without relying on texture or color.

### Edge cases

Input ["shell","shell","unknown"] normalizes to [shell,silt,sand,peat]. All four known layers remain present and depth total stays100. No geology inference is represented.

## Event contract

A changed user drag/reorder emits input/change; restoring already-default order is silent. Programmatic writes and form reset do not emit user events.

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
<script type="module" src="./components/sediment-strata/index.js"></script>
<form id="observation-form">
  <ea-sediment-strata name="observation"></ea-sediment-strata>
  <button type="reset">Reset</button>
</form>
```

```js
const encoded = new FormData(document.getElementById("observation-form")).get("observation");
const value = encoded === null ? null : JSON.parse(encoded);
```

Treat serialized form values as untrusted at any application boundary. Browser-local interlocks are interface convenience, not authorization. Use separate server-side validation and application permission checks for real-world effects.

## Verification and limitations

Hosted move Shell up, then drag Peat to the top; assert exact layer order and Fine silt22–48cm, reset and independent forms.

The hosted QA checks source, strict declarations, browser behavior at 1280, 390 and 320 CSS pixels (including reduced motion), form behavior, and independent instances before Pages deployment. See [testing guide](../../docs/testing.md), [accessibility contract](../../docs/accessibility.md), and [security model](../../docs/security-model.md). The verified source checkpoint contains fictional data only, not real sensor information. Original runtime code is MIT-licensed without external artwork.
