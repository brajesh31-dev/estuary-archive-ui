# Ledger Seal — API and behavioral contract

**Instrument 10 / Confirmation.** [Live standalone demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/ledger-seal/demo.html) · [Runtime](index.js) · [Declarations](index.d.ts)

## The public interface

Use the `ea-ledger-seal` custom element with one independent ES-module runtime. The source contains its own styles, visual geometry, input processing, normalization and lifecycle. It registers itself once, using the browser Custom Elements registry. It does not import a shared engine or call a remote service.

### State schema

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `value` | `boolean` | True only after local commit or literal true assignment | false |

Representative initial value in the gallery/demo:

```json
false
```

### Observed attributes, normalization and reset

sealed is a Boolean observed attribute; its presence establishes true/reset default. Setter records true only for literal Boolean true. Form serializes string true or false, a JSON Boolean. Review state, hold progress and stamp motion are transient. disabled cancels active hold.

### Reading and writing the value

Connect the host before writing initial state, because components can initialize their first connected state from declared attributes. The public value getter returns the normalized model; any nested collection is copied. Assign a complete value rather than patch-merging arbitrary fields (unless the caller spreads the current value). Do not access shadow internals as a stable API. Use the typed declaration to constrain caller-owned data.

```js
const control = document.querySelector("ea-ledger-seal");
await customElements.whenDefined("ea-ledger-seal");
control.value=false;
control.addEventListener("change",()=>console.log(control.value));
```

## Interaction and rendering

Hold the stamp button for at least700ms. Early pointer release, cancellation, lost capture, keyboard release or blur cancels before commit. Alternatively Review seal enables Confirm seal. Clear seal resets Boolean false. Disabled/disconnected cancels active hold.

The physical stamp descends with actual hold progress. A committed state shows seal on the paper, SEALED text and100% progress. Cancellation restores progress0. The explicit review path does not require pointer holding.

### Edge cases

A short180ms press does not commit; the string "true" does not assign Boolean true. The seal is local interaction state, not authentication or legal confirmation.

## Event contract

Changed committed Boolean emits input/change. Review, early cancellation and progress do not emit value changes. Property and attribute assignments are silent.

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
<script type="module" src="./components/ledger-seal/index.js"></script>
<form id="observation-form">
  <ea-ledger-seal name="observation"></ea-ledger-seal>
  <button type="reset">Reset</button>
</form>
```

```js
const encoded = new FormData(document.getElementById("observation-form")).get("observation");
const value = encoded === null ? null : JSON.parse(encoded);
```

Treat serialized form values as untrusted at any application boundary. Browser-local interlocks are interface convenience, not authorization. Use separate server-side validation and application permission checks for real-world effects.

## Verification and limitations

Hosted tests short180ms cancel, 820ms hold commit, sealed stage, clear, explicit review/confirm, JSON Boolean form and disabled behavior.

The hosted QA checks source, strict declarations, browser behavior at 1280, 390 and 320 CSS pixels (including reduced motion), form behavior, and independent instances before Pages deployment. See [testing guide](../../docs/testing.md), [accessibility contract](../../docs/accessibility.md), and [security model](../../docs/security-model.md). The verified source checkpoint contains fictional data only, not real sensor information. Original runtime code is MIT-licensed without external artwork.
