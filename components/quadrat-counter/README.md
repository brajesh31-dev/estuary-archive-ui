# Quadrat Counter

Classify sixteen survey cells using an algae, shell, stone or erase tool. Cell markings, occupancy percentage, per-species counts and stacked histogram are derived from the user state.

## Integration

Copy index.js only. The file holds all runtime styles, geometry, interaction and custom-element registration. No runtime dependencies, external images or stylesheet imports.

```html
<script type="module" src="index.js"></script>
<ea-quadrat-counter  name="control"></ea-quadrat-counter>
```

## Value contract

The exported QuadratCounterValue interface describes the state: cells: ("empty" | "algae" | "shell" | "stone")[];. Native form values contain JSON. A disabled attribute or disabled fieldset suppresses interaction and makes the control absent from FormData. Reset restores declared initial attributes. Each instance maintains independent state, and arbitrary unknown identifiers are normalized to valid defaults.

User-driven value changes emit bubbling input and change events, which are composed across the shadow boundary. The physical geometry follows actual state. Native controls give keyboard access, and reduced-motion styles remove transitions. Derived metrics are visible but do not overwrite source selections.

See the repository package page for the latest published preview version and GitHub Packages installation. This component becomes importable at @brajesh31-dev/estuary-archive-ui/quadrat-counter only once a preview containing it has been published. Until then, use the direct source module.

## Test expectations

Choose independent values, verify physical visual changes and derived counts/deltas, check keyboard and form reset behavior, then verify a second instance remains independent. Browser checks include desktop, mobile and reduced motion. All observations and datasets are fictional.
