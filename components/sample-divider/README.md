# Sample Divider

**Estuary Archive · 07 / Allocation**

Allocate a conserved total of 100 units across three linked portions, with real balance and vessel geometry.

[▶ Live demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/sample-divider/demo.html) · [API contract](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/sample-divider/API.md) · [Standalone source](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/components/sample-divider/index.js)

## Why this is a control, not a static card

Changing an active Field or Laboratory slider preserves that requested share and redistributes remaining total between the other existing portions in proportion. If the others had zero total, remainder is split evenly. Divide equally explicitly sets34/33/33. Form reset restores declared proportions.

Actual share drives vessel fill, segment widths and displayed counts. Balance beam tilt is based on laboratory minus field; the archive vessel and stacked bar show remainder.

## Embed the independent runtime

Copy `index.js` from this directory into your project and serve the file via HTTP(S). The module is native JavaScript with embedded scoped CSS and geometry inside the same file. It does not depend on other Estuary modules, external assets, a bundler or a remote data source.

```html
<script type="module" src="./sample-divider/index.js"></script>
<ea-sample-divider field="40" lab="40" archive="20" name="observation"></ea-sample-divider>
```

A byte-verified immutable GitHub-backed jsDelivr path is available for the exact 14-control source checkpoint, rather than a moving branch or unverified npm package:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/sample-divider/index.js"></script>
<ea-sample-divider field="40" lab="40" archive="20" name="observation"></ea-sample-divider>
```

### Registry installation

The existing public GitHub Packages v0.1.0 release contains the first three verified instruments. It does not imply that the later source controls are already published in a registry. The broader v0.2.0 candidate is prepared from independently verified source. npm publishing is staged for the verified personal and organization scopes and requires owner 2FA; do not confuse a staged package with an available registry version. Consult the [distribution guide](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/distribution.md) and [confirmed releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases) to choose an installation target. The direct file and immutable GitHub CDN path remain independently available.

## Value model

| Field | Type | Domain / semantics | Default |
|---|---|---|---|
| `field` | `number` | Integer 0–100 share | 40 |
| `lab` | `number` | Integer 0–100 share | 40 |
| `archive` | `number` | Derived integer remainder | 20 |

```json
{"field":40,"lab":40,"archive":20}
```

field, lab and archive supply initial proportions. Changing any observed attribute rereads and normalizes all defaults. Finite shares become bounded integers; a nonzero sum is proportionally rescaled to100, rounding field and lab and assigning residual to archive. All zero falls back40/40/20.

### Listen to committed state

```js
const control = document.querySelector("ea-sample-divider");
await customElements.whenDefined("ea-sample-divider");
control.addEventListener("change", () => {
  console.log(control.value);
});
```

Changed slider input emits input while moving and change on commitment. Divide equally emits both if the state changes. Setter and attribute changes are silent.

### Forms, keyboard access and motion

The host participates in native form submission under its name attribute. Values are JSON-equivalent, reset restores declared defaults, and disabled hosts are excluded from FormData. Labeled native inputs/buttons provide keyboard access, visible focus and meaningful state feedback. Reduced-motion styling removes decorative transitions without removing affordances. The detailed API describes interactions and limitations.

## Verification

Hosted keyboard tests verify41/39/20, beam tilt, 100/0/0, equal split, independent forms and reset.

From40/40/20, Field→41 yields41/39/20; Field→100 forces Lab/Archive0. The allocation is a fictional percentage model, not actual physical transfer.

Run the repository source gate and hosted browser test to verify the current implementation. See [test procedures and evidence policy](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/docs/testing.md).

Estuary's observations are fictional browser-local demonstrations. There is no real sensor, calibration certificate, operational control, private data collection or legal validation. MIT applies to original code; separate gallery art has its own [notice](https://github.com/brajesh31-dev/estuary-archive-ui/blob/main/ARTWORK.md).
