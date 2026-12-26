# Sediment Strata

Reorder four colored sediment layers by direct drag or keyboard-accessible move controls. The actual core display and cumulative depth intervals follow the ordered state. The set of four layer keys is always complete, with no duplicates.

## Integration

Copy index.js only. The file holds all runtime styles, geometry, interaction and custom-element registration. No runtime dependencies, external images or stylesheet imports.

```html
<script type="module" src="index.js"></script>
<ea-sediment-strata  name="control"></ea-sediment-strata>
```

## Value contract

The exported SedimentStrataValue interface describes the state: order: ("silt" | "sand" | "shell" | "peat")[]; The getter produces an independent object, and programmatic writes normalize invalid values without emitting user events. Native form values contain JSON. A disabled attribute or disabled fieldset suppresses interaction and makes the control absent from FormData. Reset restores declared initial attributes.

User-driven changes emit bubbling input and change events, which are composed across the shadow boundary. Keyboard operation uses native sliders or buttons; no decorative motion is required. The physical geometry follows actual state.

See the repository package page for the latest published preview version and GitHub Packages installation. This component becomes importable at @brajesh31-dev/estuary-archive-ui/sediment-strata only once a preview containing it has been published. Until then, use the direct source file.

## Test expectations

Change selections, verify state and visible geometry, check keyboard and form reset behavior, then verify a second instance remains independent. Browser checks include desktop, mobile and reduced motion. No real-world coastal measurements are represented.
