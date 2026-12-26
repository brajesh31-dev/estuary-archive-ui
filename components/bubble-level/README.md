# Bubble Level

A two-axis local tilt reference. Drag the bubble plane or adjust raw X/Y sliders. Set the current raw values as zero and calculate the relative offsets; clearing the reference restores absolute values. The bubble geometry responds to actual relative state.

## Integration

Copy index.js only. The file holds all runtime styles, geometry, interaction and custom-element registration. No runtime dependencies, external images or stylesheet imports.

```html
<script type="module" src="index.js"></script>
<ea-bubble-level x="3" y="-2" name="control"></ea-bubble-level>
```

## Value contract

The exported BubbleLevelValue interface describes the state: x: number; y: number; zeroX: number; zeroY: number;. Native form values contain JSON. A disabled attribute or disabled fieldset suppresses interaction and makes the control absent from FormData. Reset restores declared initial attributes. Each instance maintains independent state and normalizes inputs to bounded values.

User-driven value changes emit bubbling input and change events, which are composed across the shadow boundary. Pointer and keyboard equivalents preserve value semantics. The geometry follows actual state. Reduced-motion styles remove transitions. Programmatic assignments are silent; raw and reference state remain separate.

See the repository package page for the latest published preview version and GitHub Packages installation. This component becomes importable at @brajesh31-dev/estuary-archive-ui/bubble-level only once a preview containing it has been published. Until then, use the direct source module.

## Test expectations

Choose independent values, verify physical visual changes and derived offsets or elapsed time, check keyboard and form reset behavior, then verify a second instance remains independent. Browser checks include desktop, mobile and reduced motion. The controls are fictional field instruments and are not intended for real safety-critical measurement.
