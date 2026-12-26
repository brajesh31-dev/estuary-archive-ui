# Station Comparator — API and behavioral contract

**Instrument 12 / Comparison.** [Live standalone demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/station-comparator/demo.html) · [Runtime](index.js) · [Declarations](index.d.ts)

## The public interface

Use the `ea-station-comparator` custom element with one independent ES-module runtime. The source contains its own styles, visual geometry, input processing, normalization and lifecycle. It registers itself once, using the browser Custom Elements registry. It does not import a shared engine or call a remote service.

### State schema

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `left` | `'mudflat'\|'marsh'\|'channel'\|'shelf'` | Reference A | mudflat |
| `right` | `same key union` | Reference B | shelf |

Representative initial value in the gallery/demo:

```json
{"left":"mudflat","right":"shelf"}
```

### Observed attributes, normalization and reset

left/right observed attributes declare independent initial/current keys. Unknown left falls back mudflat and unknown right shelf. Equal left/right is valid. Reset reads both. Fixed synthetic references are Mudflat18.1°C/12.8PSU/33NTU, Marsh17.3/18.4/25, Channel15.7/24.6/14, Shelf13.2/31.7/5.

### Reading and writing the value

Connect the host before writing initial state, because components can initialize their first connected state from declared attributes. The public value getter returns the normalized model; any nested collection is copied. Assign a complete value rather than patch-merging arbitrary fields (unless the caller spreads the current value). Do not access shadow internals as a stable API. Use the typed declaration to constrain caller-owned data.

```js
const control = document.querySelector("ea-station-comparator");
await customElements.whenDefined("ea-station-comparator");
control.value={left:"marsh",right:"shelf"};
// Temperature delta -4.1.
control.value={left:control.value.right,right:control.value.left};
```

## Interaction and rendering

Select each station independently using native select controls. Swap stations exchanges A/B; no other mutation occurs. Keyboard selection relies on native behavior.

Column bar widths use each value divided by fixed reference maxima. Numeric deltas are B−A, formatted to one decimal, and invert when keys swap. Both source labels remain visible.

### Edge cases

Selecting the same station on both sides yields zero differences. Swap identical keys does not fabricate a new state. These are fictional static data records.

## Event contract

Changed user selections or a changed swap emit input/change. Programmatic writes are silent; same-key unchanged assignment does not fabricate an event.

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
<script type="module" src="./components/station-comparator/index.js"></script>
<form id="observation-form">
  <ea-station-comparator left="mudflat" right="shelf" name="observation"></ea-station-comparator>
  <button type="reset">Reset</button>
</form>
```

```js
const encoded = new FormData(document.getElementById("observation-form")).get("observation");
const value = encoded === null ? null : JSON.parse(encoded);
```

Treat serialized form values as untrusted at any application boundary. Browser-local interlocks are interface convenience, not authorization. Use separate server-side validation and application permission checks for real-world effects.

## Verification and limitations

Hosted tests select Marsh A, verify17.3°C and−4.1 delta, swap to+4.1, verify forms/reset and independent instances.

The hosted QA checks source, strict declarations, browser behavior at 1280, 390 and 320 CSS pixels (including reduced motion), form behavior, and independent instances before Pages deployment. See [testing guide](../../docs/testing.md), [accessibility contract](../../docs/accessibility.md), and [security model](../../docs/security-model.md). The verified source checkpoint contains fictional data only, not real sensor information. Original runtime code is MIT-licensed without external artwork.
