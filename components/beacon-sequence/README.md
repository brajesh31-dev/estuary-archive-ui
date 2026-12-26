# Beacon Sequence

Create an eight-frame fictional light pattern, adjust the conservative 400–1000 ms frame interval and preview the sequence. Playback has real timer state, updates the physical lighthouse and active frame, and stops on disable or disconnect.

## Integration

Copy index.js only. The file holds all runtime styles, geometry, interaction and custom-element registration. No runtime dependencies, external images or stylesheet imports.

```html
<script type="module" src="index.js"></script>
<ea-beacon-sequence interval="450" name="control"></ea-beacon-sequence>
```

## Value contract

The exported BeaconSequenceValue type describes the state: pattern: boolean[]; interval: number;. Native form values contain JSON. A disabled attribute or disabled fieldset suppresses interaction and makes the control absent from FormData. Reset restores declared initial attributes. Each instance maintains independent state; temporary preview or progress is not committed application data.

User-driven value changes emit bubbling input and change events, which are composed across the shadow boundary. The visual stage follows actual state. Native controls give keyboard access without requiring pointer geometry. Reduced-motion styles remove unnecessary transitions.

See the repository package page for the latest published preview version and GitHub Packages installation. This component becomes importable at @brajesh31-dev/estuary-archive-ui/beacon-sequence only once a preview containing it has been published. Until then, use the direct source file.

## Test expectations

Change state, verify physical visual changes and cancellation, check keyboard and form reset behavior, then verify a second instance remains independent. Browser checks include desktop, mobile and reduced motion. The UI is fictional and not suitable for real-world navigational signaling or legal record authentication.
