# Beacon Sequence — API and behavioral contract

**Instrument 09 / Sequencing.** [Live standalone demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/beacon-sequence/demo.html) · [Runtime](index.js) · [Declarations](index.d.ts)

## The public interface

Use the `ea-beacon-sequence` custom element with one independent ES-module runtime. The source contains its own styles, visual geometry, input processing, normalization and lifecycle. It registers itself once, using the browser Custom Elements registry. It does not import a shared engine or call a remote service.

### State schema

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `pattern` | `boolean[]` | Exactly8 Boolean frames | [true,false,false,true,false,false,false,false] |
| `interval` | `number` | 400–1000 ms, step50 | 450 |

Representative initial value in the gallery/demo:

```json
{"pattern":[true,false,false,true,false,false,false,false],"interval":450}
```

### Observed attributes, normalization and reset

interval is observed and declares initial/current pacing. Array input is padded/truncated to eight positions; only literal true is on. Non-array input uses the documented default pattern. Interval clamps to400–1000 and quantizes by50. Reset stops preview and restores both defaults; disabling/disconnection stops playback.

### Reading and writing the value

Connect the host before writing initial state, because components can initialize their first connected state from declared attributes. The public value getter returns the normalized model; any nested collection is copied. Assign a complete value rather than patch-merging arbitrary fields (unless the caller spreads the current value). Do not access shadow internals as a stable API. Use the typed declaration to constrain caller-owned data.

```js
const control = document.querySelector("ea-beacon-sequence");
await customElements.whenDefined("ea-beacon-sequence");
control.value={pattern:[true,false,true,false],interval:600};
// Padded to8; preview stays stopped.
```

## Interaction and rendering

Toggle each native frame button, then choose interval. Preview starts the local timer at frame1. Pause preview stops and clears active-frame display; Clear frames turns all eight values off but preserves interval. Changing interval while playing restarts pacing; playback is never automatic.

Lamp and beam reflect actual active frame; selected frame indicator tracks timer index. Preview state is transient and not serialized in value. No external signal is sent. Slow cadence bounds the local visual preview.

### Edge cases

Requested interval100 normalizes to400; interval1400 to1000. All-off pattern remains valid and previews without light. This is not a real navigational signaling editor.

## Event contract

Changed frame or interval edits emit input/change. Preview start/stop is not a change to public value. Programmatic assignment is silent and does not automatically start preview.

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
<script type="module" src="./components/beacon-sequence/index.js"></script>
<form id="observation-form">
  <ea-beacon-sequence interval="450" name="observation"></ea-beacon-sequence>
  <button type="reset">Reset</button>
</form>
```

```js
const encoded = new FormData(document.getElementById("observation-form")).get("observation");
const value = encoded === null ? null : JSON.parse(encoded);
```

Treat serialized form values as untrusted at any application boundary. Browser-local interlocks are interface convenience, not authorization. Use separate server-side validation and application permission checks for real-world effects.

## Verification and limitations

Hosted tests toggle frame3, set500ms, verify active frame2 unlit, pause and check no active lamp/frame; forms/reset and independent instances pass.

The hosted QA checks source, strict declarations, browser behavior at 1280, 390 and 320 CSS pixels (including reduced motion), form behavior, and independent instances before Pages deployment. See [testing guide](../../docs/testing.md), [accessibility contract](../../docs/accessibility.md), and [security model](../../docs/security-model.md). The verified source checkpoint contains fictional data only, not real sensor information. Original runtime code is MIT-licensed without external artwork.
