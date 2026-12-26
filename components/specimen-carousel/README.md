# Specimen Carousel

Rotate a physical four-sector specimen wheel to select one classification. The previous/next controls and direct specimen buttons operate the same actual selected key. Seal the chosen entry to prevent UI changes; unseal to select again.

## Integration

Copy index.js only. The file holds all runtime styles, geometry, interaction and custom-element registration. No runtime dependencies, external images or stylesheet imports.

```html
<script type="module" src="index.js"></script>
<form><ea-specimen-carousel selected="silt" name="control"></ea-specimen-carousel></form>
```

## Code-only package installation

After the 0.2.0 preview has passed its verified GitHub publication, use the GitHub Packages registry (not public npm):

```sh
npm install --registry https://npm.pkg.github.com @brajesh31-dev/estuary-archive-ui@0.2.0
```

```js
import "@brajesh31-dev/estuary-archive-ui/specimen-carousel";
```

GitHub Packages may require an authenticated npm client with read:packages access. The direct module remains usable without a registry or bundler.

## Value contract

The exported SpecimenCarouselValue interface describes the state: selected: "silt" | "sand" | "shell" | "algae"; locked: boolean; The getter produces a new object, and programmatic writes normalize invalid inputs without emitting user events. Native form values contain JSON. A disabled attribute or disabled fieldset suppresses interaction and makes the control absent from FormData. Reset restores declared initial attributes.

User-driven changes emit bubbling input and change events, which are composed across the shadow boundary. Pointer-oriented controls emit input while tracking and change when the pointer gesture ends; keyboard operation is available through the native inputs/buttons. Reduced-motion users retain full state and control without decorative movement.

## Test expectations

Use the chart or animated instrument directly, verify actual value changes and corresponding geometry, check keyboard and form reset behavior, then verify a second instance remains independent. Browser checks include desktop, mobile and reduced motion. No real-world coastal measurements are represented.
