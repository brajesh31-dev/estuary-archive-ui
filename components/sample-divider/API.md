# Sample Divider — API and behavioral contract

**Instrument 07 / Allocation.** [Live standalone demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/sample-divider/demo.html) · [Runtime](index.js) · [Declarations](index.d.ts)

## The public interface

Use the `ea-sample-divider` custom element with one independent ES-module runtime. The source contains its own styles, visual geometry, input processing, normalization and lifecycle. It registers itself once, using the browser Custom Elements registry. It does not import a shared engine or call a remote service.

### State schema

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `field` | `number` | Integer 0–100 share | 40 |
| `lab` | `number` | Integer 0–100 share | 40 |
| `archive` | `number` | Derived integer remainder | 20 |

Representative initial value in the gallery/demo:

```json
{"field":40,"lab":40,"archive":20}
```

### Observed attributes, normalization and reset

field, lab and archive supply initial proportions. Changing any observed attribute rereads and normalizes all defaults. Finite shares become bounded integers; a nonzero sum is proportionally rescaled to100, rounding field and lab and assigning residual to archive. All zero falls back40/40/20.

### Reading and writing the value

Connect the host before writing initial state, because components can initialize their first connected state from declared attributes. The public value getter returns the normalized model; any nested collection is copied. Assign a complete value rather than patch-merging arbitrary fields (unless the caller spreads the current value). Do not access shadow internals as a stable API. Use the typed declaration to constrain caller-owned data.

```js
const control = document.querySelector("ea-sample-divider");
await customElements.whenDefined("ea-sample-divider");
control.value={field:20,lab:20,archive:10};
const total=Object.values(control.value).reduce((a,b)=>a+b,0); //100
```

## Interaction and rendering

Changing an active Field or Laboratory slider preserves that requested share and redistributes remaining total between the other existing portions in proportion. If the others had zero total, remainder is split evenly. Divide equally explicitly sets34/33/33. Form reset restores declared proportions.

Actual share drives vessel fill, segment widths and displayed counts. Balance beam tilt is based on laboratory minus field; the archive vessel and stacked bar show remainder.

### Edge cases

From40/40/20, Field→41 yields41/39/20; Field→100 forces Lab/Archive0. The allocation is a fictional percentage model, not actual physical transfer.

## Event contract

Changed slider input emits input while moving and change on commitment. Divide equally emits both if the state changes. Setter and attribute changes are silent.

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
<script type="module" src="./components/sample-divider/index.js"></script>
<form id="observation-form">
  <ea-sample-divider field="40" lab="40" archive="20" name="observation"></ea-sample-divider>
  <button type="reset">Reset</button>
</form>
```

```js
const encoded = new FormData(document.getElementById("observation-form")).get("observation");
const value = encoded === null ? null : JSON.parse(encoded);
```

Treat serialized form values as untrusted at any application boundary. Browser-local interlocks are interface convenience, not authorization. Use separate server-side validation and application permission checks for real-world effects.

## Verification and limitations

Hosted keyboard tests verify41/39/20, beam tilt, 100/0/0, equal split, independent forms and reset.

The hosted QA checks source, strict declarations, browser behavior at 1280, 390 and 320 CSS pixels (including reduced motion), form behavior, and independent instances before Pages deployment. See [testing guide](../../docs/testing.md), [accessibility contract](../../docs/accessibility.md), and [security model](../../docs/security-model.md). The verified source checkpoint contains fictional data only, not real sensor information. Original runtime code is MIT-licensed without external artwork.
