# Sample Divider

Allocate a fixed 100-unit sample across field, lab and archive portions. Changing one active portion redistributes the remainder proportionally across the other two; real allocation drives beam tilt, pan fill and a stacked inventory.

## Integration

Copy index.js only. The file holds all runtime styles, geometry, interaction and custom-element registration. No runtime dependencies, external images or stylesheet imports.

```html
<script type="module" src="index.js"></script>
<ea-sample-divider field="40" lab="40" archive="20" name="control"></ea-sample-divider>
```

## Value contract

The exported SampleDividerValue interface describes the state: field: number; lab: number; archive: number; The getter produces an independent object, and programmatic writes normalize invalid values without emitting user events. Native form values contain JSON. A disabled attribute or disabled fieldset suppresses interaction and makes the control absent from FormData. Reset restores declared initial attributes.

User-driven changes emit bubbling input and change events, which are composed across the shadow boundary. Keyboard operation uses native sliders or buttons; no decorative motion is required. The physical geometry follows actual state.

See the repository package page for the latest published preview version and GitHub Packages installation. This component becomes importable at @brajesh31-dev/estuary-archive-ui/sample-divider only once a preview containing it has been published. Until then, use the direct source file.

## Test expectations

Change selections, verify state and visible geometry, check keyboard and form reset behavior, then verify a second instance remains independent. Browser checks include desktop, mobile and reduced motion. No real-world coastal measurements are represented.
