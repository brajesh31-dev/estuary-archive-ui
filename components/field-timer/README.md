# Field Timer

An independent browser-local observation countdown. Choose 5–60 seconds, start/pause/resume and reset. Real monotonic elapsed time drives the dial, remaining seconds and completion event; pausing preserves fractional elapsed time.

## Integration

Copy index.js only. The file holds all runtime styles, geometry, interaction and custom-element registration. No runtime dependencies, external images or stylesheet imports.

```html
<script type="module" src="index.js"></script>
<ea-field-timer duration="20" name="control"></ea-field-timer>
```

## Value contract

The exported FieldTimerValue interface describes the state: duration: number; remaining: number; running: boolean; complete: boolean;. Native form values contain JSON. A disabled attribute or disabled fieldset suppresses interaction and makes the control absent from FormData. Reset restores declared initial attributes. Each instance maintains independent state and normalizes inputs to bounded values.

User-driven value changes emit bubbling input and change events, which are composed across the shadow boundary. Pointer and keyboard equivalents preserve value semantics. The geometry follows actual state. Reduced-motion styles remove transitions. Programmatic timer value assignment restores a paused snapshot rather than automatically starting an elapsed-time process. Timer completion also emits a composed complete event.

See the repository package page for the latest published preview version and GitHub Packages installation. This component becomes importable at @brajesh31-dev/estuary-archive-ui/field-timer only once a preview containing it has been published. Until then, use the direct source module.

## Test expectations

Choose independent values, verify physical visual changes and derived offsets or elapsed time, check keyboard and form reset behavior, then verify a second instance remains independent. Browser checks include desktop, mobile and reduced motion. The controls are fictional field instruments and are not intended for real safety-critical measurement.
