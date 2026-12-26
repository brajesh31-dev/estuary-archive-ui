# Quadrat Counter — API and behavioral contract

**Instrument 11 / Spatial coverage.** [Live standalone demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/quadrat-counter/demo.html) · [Runtime](index.js) · [Declarations](index.d.ts)

## The public interface

Use the `ea-quadrat-counter` custom element with one independent ES-module runtime. The source contains its own styles, visual geometry, input processing, normalization and lifecycle. It registers itself once, using the browser Custom Elements registry. It does not import a shared engine or call a remote service.

### State schema

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `cells` | `('empty'\|'algae'\|'shell'\|'stone')[]` | Exactly16 row-major classifications | 16 empty cells |

Representative initial value in the gallery/demo:

```json
{"cells":["empty","empty","empty","empty","empty","empty","empty","empty","empty","empty","empty","empty","empty","empty","empty","empty"]}
```

### Observed attributes, normalization and reset

Only disabled is observed. Set value after connection to preload markings. Array is padded/truncated to sixteen; unknown/missing keys become empty. Ordering is row-major A1–A4 through D1–D4. Getter returns a copied array. Form reset clears and selects default Algae tool.

### Reading and writing the value

Connect the host before writing initial state, because components can initialize their first connected state from declared attributes. The public value getter returns the normalized model; any nested collection is copied. Assign a complete value rather than patch-merging arbitrary fields (unless the caller spreads the current value). Do not access shadow internals as a stable API. Use the typed declaration to constrain caller-owned data.

```js
const control = document.querySelector("ea-quadrat-counter");
await customElements.whenDefined("ea-quadrat-counter");
control.value={cells:["algae","shell","stone"]};
// Remaining13 cells empty, displayed coverage19%.
```

## Interaction and rendering

Select a marking tool (Algae, Shell, Stone or Erase); activate a cell to set its chosen classification. Button labels communicate current state and selected tool. Clear quadrat restores all cells to empty.

Code-native cell glyphs follow each actual key. Counts are computed from the array and rounded coverage = round((16−empty)/16×100). Histogram segment widths derive from the same counts.

### Edge cases

Unknown keys normalize to empty. Exactly2 occupied cells yield displayed coverage13% via rounding of12.5. Fictional example, not ecological survey estimation.

## Event contract

Changed cell datasets emit input/change. Selecting editing tool alone is presentation state and emits no value event. Programmatic assignments are silent.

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
<script type="module" src="./components/quadrat-counter/index.js"></script>
<form id="observation-form">
  <ea-quadrat-counter name="observation"></ea-quadrat-counter>
  <button type="reset">Reset</button>
</form>
```

```js
const encoded = new FormData(document.getElementById("observation-form")).get("observation");
const value = encoded === null ? null : JSON.parse(encoded);
```

Treat serialized form values as untrusted at any application boundary. Browser-local interlocks are interface convenience, not authorization. Use separate server-side validation and application permission checks for real-world effects.

## Verification and limitations

Hosted tests mark algae/shell, verify actual cells and coverage13%, erase algae, clear all, reset and independent form values.

The hosted QA checks source, strict declarations, browser behavior at 1280, 390 and 320 CSS pixels (including reduced motion), form behavior, and independent instances before Pages deployment. See [testing guide](../../docs/testing.md), [accessibility contract](../../docs/accessibility.md), and [security model](../../docs/security-model.md). The verified source checkpoint contains fictional data only, not real sensor information. Original runtime code is MIT-licensed without external artwork.
