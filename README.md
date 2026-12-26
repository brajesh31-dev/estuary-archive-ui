# Estuary Archive UI

**A coastal field collection by Brajesh Kumar.** Original, dependency-free native web components that turn measurements into tangible interface controls. The design language draws from archival charts, salt-weathered brass, sea-glass, calibrated instrument dials and the quiet visual hierarchy of scientific field notes.

Development target: **99 distinct instruments**, chosen randomly once from 30–300. The progress count in the gallery and component registry reflects implemented controls only; it is not a claim that the entire target is ready.

## Use
- Open the gallery or standalone examples via a local HTTP server.
- Every custom element has keyboard-operable native input, a documented value and change event, form association, and reduced motion styles.
- The synthetic data in the tide plot is an illustration; this project is not a real navigation, safety or environmental prediction instrument.

```html
<script type="module" src="components/tide-plot/index.js"></script>
<ea-tide-plot name="observation"></ea-tide-plot>
```

## Implemented source controls

| Instrument | Actual state and operation | Module |
| --- | --- | --- |
| Tide plot | Synthetic observation hour and tidal amplitude alter the waveform and reading. | [Standalone module](components/tide-plot/) |
| Depth sampler | Lower an animated sample bottle and store a short rolling depth log. | [Standalone module](components/depth-sampler/) |
| Transect picker | Select ordered stations to redraw a route. | [Standalone module](components/transect-picker/) |
| Survey brush | Directly drag two chart handles; bounds, interval length and mean update together. | [Standalone module](components/survey-brush/) |
| Specimen carousel | Rotate a sample wheel, choose a specimen and seal/unseal the classification. | [Standalone module](components/specimen-carousel/) |
| Current vane | Directly drag a polar vector, updating its bearing, length and flow movement. | [Standalone module](components/current-vane/) |
| Sample divider | Allocate a conserved 100-unit sample; proportional linked portions tilt a balance. | [Standalone module](components/sample-divider/) |
| Sediment strata | Reorder known layers to recalculate the core geometry and depths. | [Standalone module](components/sediment-strata/) |
| Beacon sequence | Toggle an eight-frame local animation and select frame interval. | [Standalone module](components/beacon-sequence/) |
| Ledger seal | Deliberate hold-to-commit or explicit two-step confirmation, with a physical stamp. | [Standalone module](components/ledger-seal/) |
| Quadrat counter | Mark spatial cells and calculate actual classification coverage and counts. | [Standalone module](components/quadrat-counter/) |
| Station comparator | Choose and swap two independent reference datasets; derive signed differences. | [Standalone module](components/station-comparator/) |
| Bubble level | Set two-axis raw tilt, tare the local reference, and calculate actual relative offset. | [Standalone module](components/bubble-level/) |
| Field timer | Browser-local countdown, pause/resume, reset and actual completion event. | [Standalone module](components/field-timer/) |

The source registry contains fourteen controls. Each runtime module is one independent file with its own styles and geometry, no downloads or shared JavaScript. The live gallery is deployed only after hosted verification. Package releases are code-only previews of the implemented inventory, not completed 99-instrument releases.

## Repository journey
1. Validate each instrument in isolation and on the gallery.
2. Preserve independently meaningful controls; never clone recolors merely to meet the target.
3. Document value contracts, keyboard behavior and limitations, and run regression checks.
4. Deploy the verified source to GitHub Pages.

See [CONTRIBUTING](CONTRIBUTING.md), [SECURITY](SECURITY.md) and [ARTWORK](ARTWORK.md). Original code is intended for MIT distribution; imagery is maintained separately.
