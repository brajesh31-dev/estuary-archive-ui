# Specimen Carousel — API and behavioral contract

**Instrument 05 / Classification.** [Live standalone demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/specimen-carousel/demo.html) · [Runtime](index.js) · [Declarations](index.d.ts)

## The public interface

Use the `ea-specimen-carousel` custom element with one independent ES-module runtime. The source contains its own styles, visual geometry, input processing, normalization and lifecycle. It registers itself once, using the browser Custom Elements registry. It does not import a shared engine or call a remote service.

### State schema

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `selected` | `'silt'\|'sand'\|'shell'\|'algae'` | One known material key | silt |
| `locked` | `boolean` | True only when sealed or literal true assigned | false |

Representative initial value in the gallery/demo:

```json
{"selected":"silt","locked":false}
```

### Observed attributes, normalization and reset

selected and locked are observed attributes. locked and disabled use Boolean attribute presence. Invalid selected keys fall back to silt. A programmatic object sets locked only for literal true; external controlled writes are allowed even if local editing is sealed. Reset reads both declared defaults.

### Reading and writing the value

Connect the host before writing initial state, because components can initialize their first connected state from declared attributes. The public value getter returns the normalized model; any nested collection is copied. Assign a complete value rather than patch-merging arbitrary fields (unless the caller spreads the current value). Do not access shadow internals as a stable API. Use the typed declaration to constrain caller-owned data.

```js
const control = document.querySelector("ea-specimen-carousel");
await customElements.whenDefined("ea-specimen-carousel");
control.value={selected:"shell",locked:false};
control.value={...control.value,locked:true};
```

## Interaction and rendering

Previous and Next rotate circularly through the four distinct materials. Direct buttons choose a keyed material. Seal selection disables both directional and material selection controls; Unseal selection re-enables them. Disabled suppresses all controls.

Original code-native wheel sectors have different physical textures. A shortest-path sector rotation follows the actual key. Sealed status and button availability derive from locked, and pressed states continue to identify selected material without motion.

### Edge cases

Assign {selected:"unrecognized",locked:1}; state normalizes to silt and false. Sealing is a local UI interlock, not a security credential or immutable legal record.

## Event contract

Changed user selection and seal/unseal actions emit composed input/change; getter returns a fresh object. Property and attribute updates are silent. UI locking is not an authorization or physical integrity guarantee.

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
<script type="module" src="./components/specimen-carousel/index.js"></script>
<form id="observation-form">
  <ea-specimen-carousel selected="silt" name="observation"></ea-specimen-carousel>
  <button type="reset">Reset</button>
</form>
```

```js
const encoded = new FormData(document.getElementById("observation-form")).get("observation");
const value = encoded === null ? null : JSON.parse(encoded);
```

Treat serialized form values as untrusted at any application boundary. Browser-local interlocks are interface convenience, not authorization. Use separate server-side validation and application permission checks for real-world effects.

## Verification and limitations

Hosted tests rotate silt→sand and assert -90deg wheel rotation, seal and check disabled choices, unseal and select shell, verify reset and independent state.

The hosted QA checks source, strict declarations, browser behavior at 1280, 390 and 320 CSS pixels (including reduced motion), form behavior, and independent instances before Pages deployment. See [testing guide](../../docs/testing.md), [accessibility contract](../../docs/accessibility.md), and [security model](../../docs/security-model.md). The verified source checkpoint contains fictional data only, not real sensor information. Original runtime code is MIT-licensed without external artwork.
