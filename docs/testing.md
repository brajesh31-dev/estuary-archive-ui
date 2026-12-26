# Verification and testing

## Verified baseline

The fourteen implemented controls were exercised in [Pages run 51876793128](https://github.com/brajesh31-dev/estuary-archive-ui/actions/runs/51876793128), at exact source [990a1b91747705ad82f2d56fb7aeac634887678f](https://github.com/brajesh31-dev/estuary-archive-ui/commit/990a1b91747705ad82f2d56fb7aeac634887678f). Hosted jobs verified source inventory, strict TypeScript declarations, actual browser behavior and a Pages deployment. This historical baseline does not guarantee later changes; use the current exact commit's workflow result.

## Reproduce source checks

Run from the repository root:

~~~sh
node tools/verify.mjs
node tools/verify-docs.mjs
node tools/verify-package.mjs
~~~

Source validation checks the actual registry entries, exact gallery count, module syntax and independent runtime contract. Documentation verification checks registry-to-guide links, required API sections and in-repository Markdown references without fetching remote URLs. Package verification performs an offline dry-run, checks exact archive inventory and verifies that modules/types export from the registry. It does not publish or perform registry authentication.

The source is usable without installing any runtime dependency. Browser tooling is separate and version-pinned. For local verification, install the exact test tools into a temporary test-only directory, never into the shipped component. The hosted workflow currently uses Playwright1.56.0 and TypeScript5.9.3.

~~~sh
npm install --prefix /tmp/estuary-test --ignore-scripts --no-audit --no-fund playwright@1.56.0 typescript@5.9.3
/tmp/estuary-test/node_modules/.bin/tsc --noEmit --strict --lib ES2022,DOM components/*/index.d.ts
/tmp/estuary-test/node_modules/.bin/playwright install --only-shell chromium
NODE_PATH=/tmp/estuary-test/node_modules node tools/browser-test.cjs
~~~

If the environment has no network or a usable Chromium installation, the pinned hosted Actions runner is the appropriate independent verification environment. Do not claim a local browser pass based on module syntax. Test-tool installation is a development/CI operation, not a runtime import or a registry publication.

## Browser matrix

The suite starts a temporary local static server from the repository root, opens the actual gallery and every standalone form demo, and always stops the server and browser after testing. It exercises 1280px desktop, 390px mobile-size and 320px narrow viewport (with reduced motion on the narrow test). The actual browser source is [tools/browser-test.cjs](../tools/browser-test.cjs).

| Control | Example regression tested in browser |
| --- | --- |
| Tide Plot | Native slider changes waveform geometry and observation time |
| Depth Sampler | Depth increments, capture then clear actual log |
| Transect Picker | Route C→A yields exact ordered SVG points; remove selected station |
| Survey Brush | Direct handle drag, non-crossing endpoint constraints, derived selection width |
| Specimen Carousel | Rotate, seal interlock, then unseal and select another key |
| Current Vane | Direct polar vector drag, speed input and still-water state |
| Sample Divider | Conserved total, 100% edge, linked shares and balance tilt |
| Sediment Strata | Move and direct drag reorder data and cumulative depth intervals |
| Beacon Sequence | Frame toggles, real preview pacing and stopped visual state |
| Ledger Seal | Early hold cancellation, actual long hold commit, explicit review alternative |
| Quadrat Counter | Actual sixteen-cell values, per-kind counts and 13% two-cell coverage |
| Station Comparator | Key selection and swapped signed comparison deltas |
| Bubble Level | Tare preserves raw axes, relative outputs change, pointer adjusts actual raw input |
| Field Timer | Real start, elapsed tick, pause stable, resume, reset and completion event |

For each standalone demo, the suite verifies default value, form JSON, programmatic state changes, native reset, independent second instance, and disabled omission from FormData. It also checks for page errors, loaded gallery art and horizontal document overflow. These tests do not simply search for strings; they operate actual pointer/keyboard controls and read the resulting state.

## Manual release checks

After the exact hosted workflow has passed:

1. Verify default branch and exact commit in the successful run.
2. Verify the deployment job did not merely start but completed successfully.
3. Open the actual live gallery, confirm its implemented count equals the registry, and exercise representative new or modified controls.
4. Confirm the package inventory is code-only and actual staged scope/version targets are correct.
5. If publishing a package or release, verify the registry/release listing and immutable version separately. A dry-run is preparation only.
6. Record any test limitations or actual failures; never weaken gates to hide a failure.

## Documentation and API contract tests

Developer documentation is part of the usability of a component. Check API examples against the actual runtime, not only the type declaration. Do not represent derived display as a public value field unless the getter actually returns it. Test reset defaults, Boolean attribute presence, boundary constraints, unknown enums, copied arrays, single-instance isolation and silent property assignment when modifying a component.

The standalone source guard does not prove absence of every unsafe construct. GitHub's built-in CodeQL and repository alerts provide additional scanning. There were zero open CodeQL and Dependabot alerts and zero unresolved secret alerts at the verified owner checkpoint, but review the latest results following changes.

## Limits

The suite uses Chromium, not a blanket claim about all browser engines, versions or assistive technologies. Reduced-motion tests verify browser behavior, not an independent visual quality grade. Real-time tests observe browser-local timing and cannot establish guarantees through device suspension. Domain measurements are synthetic and uncalibrated. For additional assistive-technology or platform-specific evaluation, record a specific accessible test environment and report the exact reproduction.

See [accessibility](accessibility.md), [security model](security-model.md), [releasing](releasing.md) and [support](../SUPPORT.md).
