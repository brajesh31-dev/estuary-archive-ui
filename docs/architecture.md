# Runtime architecture and contracts

## Standalone modules

Every public runtime is exactly one ES module that includes its own styles, rendering logic and shadow DOM. The source is intentionally independent instead of importing a shared component engine. Native custom element definitions are guarded so repeated module loading does not throw. Each instrument uses a local state object and returns copies rather than exposing mutable arrays across instances.

Native form association uses ElementInternals: JSON state is emitted as the form value, disabled state suppresses it, and the history restore callback parses only through the value normalizer. Reset is defined per control. Consumers should bind on the host rather than assuming a particular internal shadow node. Internal node shapes are implementation details.

## Input events and state

Programmatic writes to value are silent. A user action commits normalized state, updates geometry and dispatches bubbling/composed input and change events. Listen for change when storing the selected value. Native slider events are prevented from duplicating the public composed input event.

Every numeric input exposes actual state and appropriate native keyboard controls. Each station has a native button, a descriptive accessible label, and independent pressed state. The SVG route reflects selected order; no decoration substitutes for the state contract.

## Test boundaries

Data is synthetic and must not be used in real outdoor decisions. The browser test checks rendered state rather than relying solely on source strings, tests actual keyboard and button behavior, verifies form submissions and checks three viewport widths. Source validation independently ensures that gallery count and target match the registry and that each component runtime has no imports.

## Design

Gallery styling is intentionally separate from the controls so they can be embedded in applications without pulling the gallery or its imagery. The fictional coastal station photograph is used only in the showcase. Registry package files must exclude the gallery, media and demo folders while preserving component runtime and accompanying developer documentation.
