# Depth Sampler

Depth in 5 metre increments from 0 to 100. A capture stores the current reading in a five-item rolling log. Returns {depth,samples}.

## Integration

Copy index.js into your project. The file includes its own styles and vector or CSS geometry; it needs no runtime dependency.

```html
<script type="module" src="index.js"></script>
<ea-depth-sampler depth="25" name="control"></ea-depth-sampler>
```

## State and forms

Read and assign the value property; assignments normalize invalid values. User actions dispatch composed, bubbling input and change events. Form submission encodes the value as JSON. Form reset restores defaults; disabled follows native fieldset disabled and attribute state. Keyboard access uses native controls; focus remains visible. The simulation is illustrative, not measurement data for real navigation.

## Test expectations

Exercise the visible input to change the state, confirm visual geometry updates, test form reset and disabled state, and ensure narrow viewport does not overflow. See the project browser suite.
