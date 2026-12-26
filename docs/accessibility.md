# Accessibility and motion guide

Estuary prioritizes native form controls and a text-supported visual metaphor. This document describes implemented interaction paths, evaluation steps and limitations. It is not formal WCAG certification, and it does not assert that a single automated scan covers all assistive technologies.

## Native interface contract

Every visible interaction has a clear control name and meaningful current state. Borrow native slider, select, and button keyboard behavior rather than constructing custom focusable geometry as the only input mechanism. The stage illustration can be interpreted through textual readouts and native controls, so visual detail or movement is not required to complete the operation.

- Native slider controls provide arrow-key increments, Home and End boundaries, and a visible label. Some constraints influence the effective value: e.g., Survey Brush clamps an endpoint to the other endpoint and Sample Divider redistributes linked portions.
- Native buttons carry text/accessible names and state such as aria-pressed where appropriate. Pressed state identifies a selection independently of its color.
- The comparison uses actual select elements for station choice. Dropdown navigation uses standard browser behavior.
- The component's status text and values remain meaningful when animations are reduced or omitted.

Do not set tabindex on internal visual nodes from consumer code. The host is an integration surface; native shadow controls manage their own focus. Avoid visual-only labels or event-only interaction.

## Direct manipulation and alternatives

| Component | Physical pointer affordance | Equivalent keyboard path |
| --- | --- | --- |
| Tide Plot | Click the chart to pick time | Observation-hour native slider |
| Survey Brush | Drag brass endpoint | Two labeled native endpoint sliders |
| Current Vane | Drag polar vector | Bearing and speed sliders |
| Sediment Strata | Reorder actual core layers by drag | Explicit up/down move buttons |
| Bubble Level | Drag the vial plane | Raw X/Y sliders |
| Ledger Seal | Hold pointer/keyboard to fill progress | Explicit review then confirm buttons |

The sediment drag path is primarily tested with desktop pointer behavior. Mobile browsers differ in HTML drag-and-drop support; keyboard/native Move up/down controls remain available. Ledger's explicit review and confirm route does not require a long pointer gesture, a held keyboard key or precise timing.

## Focus and disabled behavior

Focus is visibly styled by each module. Check focus contrast against instrument backgrounds using keyboard operation, not just screenshots. A disabled host or fieldset prevents user activation and excludes the form entry. Local interlocks such as sealed selection disable only the relevant editing actions; the unseal or clear control remains available while the host itself is enabled. For reordered layers, the keyboard path attempts to restore focus to an available corresponding row control after rendering.

Disabled controls should be explained by the surrounding application if context is needed. The host does not provide an app-level permission system.

## Motion

Most movement is short and state-derived: bottle position, wheel rotation, chart handle, balance beam, vector and bubble. The reduced-motion media query removes decorative transitions/animation without suppressing state updates.

The beacon and field timer have explicitly user-started playback/time behavior. They never start automatically on import. The beacon interval is bounded to 400–1000ms per frame; stop control remains available. Reduced motion does not remove the local timing contract or numerical readout. A consumer should avoid using multiple actively flashing visual components together and provide a text-first path where needed.

The ledger progress represents actual hold duration; its review-and-confirm path is available without requiring motion. Changes in readouts are supported by textual states. Some state announcements can occur frequently during active user input or timed playback. Validate with the intended assistive technology and report problematic announcements rather than claiming perfect screen-reader behavior based solely on viewport tests.

## Evaluation checklist

1. At a desktop viewport, use Tab without a mouse. Confirm focus is visible on every interactive control.
2. Use the documented keyboard path to change each value, including non-crossing constraints and interlocks.
3. Verify visible/readable state feedback (selected key, count, status or numeric outputs), not simply color and shape.
4. Try the same controls with reduced motion enabled. Geometry should reflect the same state and user events.
5. Check a 390px and a 320px viewport for overflow, label clipping and ability to operate each target.
6. Enable a relevant screen reader, inspect names, checked/pressed state, statuses, and form controls. Test with the browser and assistive technology used by the intended audience.
7. Verify a disabled fieldset excludes the element's form value and that reset restores documented defaults.
8. Test collision cases: multiple component instances and multiple controls in one form.

The hosted browser suite checks actual keyboard and pointer paths, responsive document width, form data and reduced-motion behavior. It does not replace human accessibility evaluation. Please report specific assistive-technology issues via [support](../SUPPORT.md).
