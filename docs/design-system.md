# Visual design and instrument architecture

Estuary Archive is a collection of browser-local instruments, not decoration kits. Its fictional field observatory identity uses the physical metaphor to explain a particular manipulation, with visible readouts and actual interaction state.

## Material and type

The gallery has pale archival-paper surfaces and dark sea-green instruments. Brass/gold is reserved for selected portions, vectors, meaningful handles or status accents. Sea-glass greens indicate secondary quantities and chart geometry. Serif display type is used for the editorial collection identity; compact system UI type and monospaced readouts preserve dense information hierarchy. The design uses browser-local fonts rather than importing font files.

The original fictional workbench hero photograph is showcase material. It is not a dependency of the instrument runtime and not part of code-only packages. Stylized diagrams and controls are original code-native geometry, not screenshots of another site or copied manufacturer drawings. See [ARTWORK](../ARTWORK.md).

## Interaction before decoration

Start with a small domain model and derive a useful physical metaphor:

- A vector is a direction and magnitude, so the vane's length and angle encode both independently.
- An ordered layer list has a total and sequence, so cumulative depth boundaries change when the layer moves.
- Conservation produces a balance diagram, not three independently editable progress labels.
- A deliberate confirmation includes a state change at the threshold, cancellation, accessible equivalent and visible explicit success.
- A local timer derives its output from elapsed time rather than a decorative countdown animation.

Do not create a new component by recoloring the same state contract. Preserve the user's ability to read and modify the value, keyboard-operate the control, reset forms, and understand its current state. A component should be useful outside the gallery context.

## Reusable runtime surface

A standalone module embeds HTML structure, CSS and geometry. Do not add remote fonts, images, stylesheet links, shared JS imports, external fetches or a global framework requirement to the runtime. The gallery can remain atmospheric while individual components are independent and auditable. Native element registration, form association and scoped styling define integration boundaries.

Keep host placement flexible. Use responsive dimensions and grid/flex constraints so the controls fit narrow layouts. Internal class names and presentation variables are implementation details, not public theming APIs. If a later version introduces an explicit CSS custom-property or part contract, document exact supported names and fallback behavior rather than exposing arbitrary internal nodes.

## Motion and feedback

Motion should have a causal explanation. Movement starts with an actual value change or an explicit playback action, not uncontrolled loops. Show a textual counterpart and accessible native state. Decorative animation respects reduced-motion preference; visual feedback remains actionable.

Use the review and confirmation path for deliberate actions, and always preserve a non-pointer path for draggable or timed operations. Do not present animations as real sensor feedback or report fake measured values.

## Gallery composition

The gallery organizes distinct instruments as numbered field observations and keeps a consistent matte paper-to-sea-green material hierarchy. The current live gallery exposes the implemented count versus historical target. Every card includes a live control and standalone link. Do not show future controls as completed. Distinct original design scenes should support the interface state, not inflate the count.

See [architecture](architecture.md) and [accessibility](accessibility.md) for specific implementation and evaluation guidance.
