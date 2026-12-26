# Tide Plot

Synthetic observation hour (0–24, quarter-hour) and tidal range (0.5–4 m, tenths); returns object {hour,range}. Clicking the visible chart also selects an hour.

## Integration

Copy index.js into your project. The file includes its own styles and vector or CSS geometry; it needs no runtime dependency.

```html
<script type="module" src="index.js"></script>
<ea-tide-plot hour="6" range="2.4" name="control"></ea-tide-plot>
```

## State and forms

Read and assign the value property; assignments normalize invalid values. User actions dispatch composed, bubbling input and change events. Form submission encodes the value as JSON. Form reset restores defaults; disabled follows native fieldset disabled and attribute state. Keyboard access uses native controls; focus remains visible. The simulation is illustrative, not measurement data for real navigation.

## Test expectations

Exercise the visible input to change the state, confirm visual geometry updates, test form reset and disabled state, and ensure narrow viewport does not overflow. See the project browser suite.
