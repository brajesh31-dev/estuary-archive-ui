# Component API index

The table describes the fourteen implemented standalone controls. Every runtime is one independent module. The public state types are documented per component and associated declaration files.

## Component reference

| Instrument | Tag | Public value fields | API | Demo |
|---|---|---|---|---|
| Tide Plot | `ea-tide-plot` | `hour`, `range` | [Guide](../components/tide-plot/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/tide-plot/demo.html) |
| Depth Sampler | `ea-depth-sampler` | `depth`, `samples` | [Guide](../components/depth-sampler/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/depth-sampler/demo.html) |
| Transect Picker | `ea-transect-picker` | `stations` | [Guide](../components/transect-picker/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/transect-picker/demo.html) |
| Survey Brush | `ea-survey-brush` | `start`, `end` | [Guide](../components/survey-brush/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/survey-brush/demo.html) |
| Specimen Carousel | `ea-specimen-carousel` | `selected`, `locked` | [Guide](../components/specimen-carousel/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/specimen-carousel/demo.html) |
| Current Vane | `ea-current-vane` | `bearing`, `speed` | [Guide](../components/current-vane/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/current-vane/demo.html) |
| Sample Divider | `ea-sample-divider` | `field`, `lab`, `archive` | [Guide](../components/sample-divider/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/sample-divider/demo.html) |
| Sediment Strata | `ea-sediment-strata` | `order` | [Guide](../components/sediment-strata/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/sediment-strata/demo.html) |
| Beacon Sequence | `ea-beacon-sequence` | `pattern`, `interval` | [Guide](../components/beacon-sequence/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/beacon-sequence/demo.html) |
| Ledger Seal | `ea-ledger-seal` | `value` | [Guide](../components/ledger-seal/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/ledger-seal/demo.html) |
| Quadrat Counter | `ea-quadrat-counter` | `cells` | [Guide](../components/quadrat-counter/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/quadrat-counter/demo.html) |
| Station Comparator | `ea-station-comparator` | `left`, `right` | [Guide](../components/station-comparator/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/station-comparator/demo.html) |
| Bubble Level | `ea-bubble-level` | `x`, `y`, `zeroX`, `zeroY` | [Guide](../components/bubble-level/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/bubble-level/demo.html) |
| Field Timer | `ea-field-timer` | `duration`, `remaining`, `running`, `complete` | [Guide](../components/field-timer/API.md) | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/field-timer/demo.html) |

## Immutable module directory

The following URLs are pinned to the byte-verified baseline revision. They are GitHub-based CDN paths, independent of the status of an npm.js candidate. Use each corresponding documented tag. A current source branch path or package version must be verified separately.

| Instrument | Runtime module | Type declaration |
|---|---|---|
| Tide Plot | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/tide-plot/index.js) | [Declaration](../components/tide-plot/index.d.ts) |
| Depth Sampler | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/depth-sampler/index.js) | [Declaration](../components/depth-sampler/index.d.ts) |
| Transect Picker | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/transect-picker/index.js) | [Declaration](../components/transect-picker/index.d.ts) |
| Survey Brush | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/survey-brush/index.js) | [Declaration](../components/survey-brush/index.d.ts) |
| Specimen Carousel | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/specimen-carousel/index.js) | [Declaration](../components/specimen-carousel/index.d.ts) |
| Current Vane | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/current-vane/index.js) | [Declaration](../components/current-vane/index.d.ts) |
| Sample Divider | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/sample-divider/index.js) | [Declaration](../components/sample-divider/index.d.ts) |
| Sediment Strata | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/sediment-strata/index.js) | [Declaration](../components/sediment-strata/index.d.ts) |
| Beacon Sequence | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/beacon-sequence/index.js) | [Declaration](../components/beacon-sequence/index.d.ts) |
| Ledger Seal | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/ledger-seal/index.js) | [Declaration](../components/ledger-seal/index.d.ts) |
| Quadrat Counter | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/quadrat-counter/index.js) | [Declaration](../components/quadrat-counter/index.d.ts) |
| Station Comparator | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/station-comparator/index.js) | [Declaration](../components/station-comparator/index.d.ts) |
| Bubble Level | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/bubble-level/index.js) | [Declaration](../components/bubble-level/index.d.ts) |
| Field Timer | [Pinned module](https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/field-timer/index.js) | [Declaration](../components/field-timer/index.d.ts) |

## Public contracts

Each element normalizes a domain-specific model and exposes a value getter/setter. Programmatic value writes are silent. Components support form association, native reset and disabled field exclusion, with interaction-specific events. All of the fictional values are local to the browser. For event semantics and attribute initialization details, follow the individual guide, not shadow-DOM implementation names.

[Integration](integration.md) · [Forms and events](forms-events.md) · [Distribution](distribution.md) · [Testing](testing.md)
