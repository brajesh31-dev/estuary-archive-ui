# Beacon Sequence

**Estuary Archive · 09 / Sequencing**

A local eight-frame fictional light sequence editor. Explicit preview drives a lighthouse beam according to the selected frames.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/beacon-sequence/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/beacon-sequence/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/beacon-sequence/index.js)

## Why this is a control, not a static card

Toggle each native frame button, then choose interval. Preview starts the local timer at frame1. Pause preview stops and clears active-frame display; Clear frames turns all eight values off but preserves interval. Changing interval while playing restarts pacing; playback is never automatic.

Lamp and beam reflect actual active frame; selected frame indicator tracks timer index. Preview state is transient and not serialized in value. No external signal is sent. Slow cadence bounds the local visual preview.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./beacon-sequence/index.js"></script>
<ea-beacon-sequence interval="450" name="observation"></ea-beacon-sequence>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/beacon-sequence/index.js"></script>
<ea-beacon-sequence interval="450" name="observation"></ea-beacon-sequence>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `pattern` | `boolean[]` | Exactly8 Boolean frames | [true,false,false,true,false,false,false,false] |
| `interval` | `number` | 400–1000 ms, step50 | 450 |

```json
{"pattern":[true,false,false,true,false,false,false,false],"interval":450}
```

interval is observed and declares initial/current pacing. Array input is padded/truncated to eight positions; only literal true is on. Non-array input uses the documented default pattern. Interval clamps to400–1000 and quantizes by50. Reset stops preview and restores both defaults; disabling/disconnection stops playback.

### Listen to committed state

```js
const control = document.querySelector("ea-beacon-sequence");
await customElements.whenDefined("ea-beacon-sequence");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

Changed frame or interval edits emit input/change. Preview start/stop is not a change to public value. Programmatic assignment is silent and does not automatically start preview.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Hosted tests toggle frame3, set500ms, verify active frame2 unlit, pause and check no active lamp/frame; forms/reset and independent instances pass.

Requested interval100 normalizes to400; interval1400 to1000. All-off pattern remains valid and previews without light. This is not a real navigational signaling editor.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
