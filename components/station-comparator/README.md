# Station Comparator

Choose two independent synthetic observation stations and compare temperature, salinity and turbidity. Actual selected values change the two column scales and signed B-minus-A deltas. Swap exchanges the two keys.

## Integration

Copy index.js only. The file holds all runtime styles, geometry, interaction and custom-element registration. No runtime dependencies, external images or stylesheet imports.

```html
<script type="module" src="index.js"></script>
<ea-station-comparator left="mudflat" right="shelf" name="control"></ea-station-comparator>
```

## Value contract

The exported StationComparatorValue interface describes the state: left: "mudflat" | "marsh" | "channel" | "shelf"; right: "mudflat" | "marsh" | "channel" | "shelf";. Native form values contain JSON. A disabled attribute or disabled fieldset suppresses interaction and makes the control absent from FormData. Reset restores declared initial attributes. Each instance maintains independent state, and arbitrary unknown identifiers are normalized to valid defaults.

User-driven value changes emit bubbling input and change events, which are composed across the shadow boundary. The physical geometry follows actual state. Native controls give keyboard access, and reduced-motion styles remove transitions. Derived metrics are visible but do not overwrite source selections.

See the repository package page for the latest published preview version and GitHub Packages installation. This component becomes importable at @brajesh31-dev/estuary-archive-ui/station-comparator only once a preview containing it has been published. Until then, use the direct source module.

## Test expectations

Choose independent values, verify physical visual changes and derived counts/deltas, check keyboard and form reset behavior, then verify a second instance remains independent. Browser checks include desktop, mobile and reduced motion. All observations and datasets are fictional.
