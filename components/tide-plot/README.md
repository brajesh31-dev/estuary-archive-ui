# Tide Plot

Synthetic observation hour (0–24, quarter-hour) and tidal range (0.5–4 m, tenths); returns object {hour,range}. Clicking the visible chart also selects an hour.

## Integration

Copy index.js into your project. The file includes its own styles and vector or CSS geometry; it needs no runtime dependency.

```html
<script type="module" src="index.js"></script>
<ea-tide-plot hour="6" range="2.4" name="control"></ea-tide-plot>
```

## Published code-only package

The initial verified preview is available from GitHub Packages. Install the code-only package from its registry, not from public npm:

```sh
npm install --registry https://npm.pkg.github.com @brajesh31-dev/estuary-archive-ui@0.1.0
```

```js
import "@brajesh31-dev/estuary-archive-ui/tide-plot";
```

GitHub Packages may require an authenticated npm client with read:packages access. Copying index.js directly is the zero-dependency alternative.

## State and forms

Read and assign the value property; assignments normalize invalid values. User actions dispatch composed, bubbling input and change events. Form submission encodes the value as JSON. Form reset restores defaults; disabled follows native fieldset disabled and attribute state. Keyboard access uses native controls; focus remains visible. The simulation is illustrative, not measurement data for real navigation.

## Test expectations

Exercise the visible input to change the state, confirm visual geometry updates, test form reset and disabled state, and ensure narrow viewport does not overflow. See the project browser suite.
