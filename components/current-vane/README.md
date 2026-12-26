# Current Vane

Drag within the polar rose to set direction and speed, or operate two labeled sliders by keyboard. Bearing is bounded at 0–359 degrees; speed is bounded 0–4 knots. The visible vector and water-flow animation respond to real state; zero speed stills the flow.

## Integration

Copy index.js only. The file holds all runtime styles, geometry, interaction and custom-element registration. No runtime dependencies, external images or stylesheet imports.

```html
<script type="module" src="index.js"></script>
<form><ea-current-vane bearing="45" speed="1.5" name="control"></ea-current-vane></form>
```

## Code-only package installation

After the 0.2.0 preview has passed its verified GitHub publication, use the GitHub Packages registry (not public npm):

```sh
npm install --registry https://npm.pkg.github.com @brajesh31-dev/estuary-archive-ui@0.2.0
```

```js
import "@brajesh31-dev/estuary-archive-ui/current-vane";
```

GitHub Packages may require an authenticated npm client with read:packages access. The direct module remains usable without a registry or bundler.

## Value contract

The exported CurrentVaneValue interface describes the state: bearing: number; speed: number; The getter produces a new object, and programmatic writes normalize invalid inputs without emitting user events. Native form values contain JSON. A disabled attribute or disabled fieldset suppresses interaction and makes the control absent from FormData. Reset restores declared initial attributes.

User-driven changes emit bubbling input and change events, which are composed across the shadow boundary. Pointer-oriented controls emit input while tracking and change when the pointer gesture ends; keyboard operation is available through the native inputs/buttons. Reduced-motion users retain full state and control without decorative movement.

## Test expectations

Use the chart or animated instrument directly, verify actual value changes and corresponding geometry, check keyboard and form reset behavior, then verify a second instance remains independent. Browser checks include desktop, mobile and reduced motion. No real-world coastal measurements are represented.
