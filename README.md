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

## Repository journey
1. Validate each instrument in isolation and on the gallery.
2. Preserve independently meaningful controls; never clone recolors merely to meet the target.
3. Document value contracts, keyboard behavior and limitations, and run regression checks.
4. Deploy the verified source to GitHub Pages.

See [CONTRIBUTING](CONTRIBUTING.md), [SECURITY](SECURITY.md) and [ARTWORK](ARTWORK.md). Original code is intended for MIT distribution; imagery is maintained separately.
