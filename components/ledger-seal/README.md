# Ledger Seal

**Estuary Archive · 10 / Confirmation**

A deliberate local Boolean confirmation via 700-ms hold or an explicit two-step review/confirm path.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/ledger-seal/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/ledger-seal/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/ledger-seal/index.js)

## Why this is a control, not a static card

Hold the stamp button for at least700ms. Early pointer release, cancellation, lost capture, keyboard release or blur cancels before commit. Alternatively Review seal enables Confirm seal. Clear seal resets Boolean false. Disabled/disconnected cancels active hold.

The physical stamp descends with actual hold progress. A committed state shows seal on the paper, SEALED text and100% progress. Cancellation restores progress0. The explicit review path does not require pointer holding.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./ledger-seal/index.js"></script>
<ea-ledger-seal name="observation"></ea-ledger-seal>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/ledger-seal/index.js"></script>
<ea-ledger-seal name="observation"></ea-ledger-seal>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `value` | `boolean` | True only after local commit or literal true assignment | false |

```json
false
```

sealed is a Boolean observed attribute; its presence establishes true/reset default. Setter records true only for literal Boolean true. Form serializes string true or false, a JSON Boolean. Review state, hold progress and stamp motion are transient. disabled cancels active hold.

### Listen to committed state

```js
const control = document.querySelector("ea-ledger-seal");
await customElements.whenDefined("ea-ledger-seal");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

Changed committed Boolean emits input/change. Review, early cancellation and progress do not emit value changes. Property and attribute assignments are silent.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Hosted tests short180ms cancel, 820ms hold commit, sealed stage, clear, explicit review/confirm, JSON Boolean form and disabled behavior.

A short180ms press does not commit; the string "true" does not assign Boolean true. The seal is local interaction state, not authentication or legal confirmation.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
