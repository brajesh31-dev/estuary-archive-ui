# Integration guide

## Choose the smallest delivery surface

A component is a single self-contained ES module. It registers one custom-element tag, embeds its styles and visualization, and exposes a local value contract. There is no runtime shared by the entire collection. Every folder has a module, declaration, standalone demo, developer README and detailed API.

Three integration routes exist. Choose local source when you need an unbundled file you can audit or vendor. Choose an immutable GitHub-backed CDN URL when you want simple pinned delivery without package-manager configuration. Choose a registry package only if its exact version is actually available and contains the required component export. The current public GitHub v0.1.0 package has the initial3 controls; the broader source checkpoint contains14. See [distribution](distribution.md) for staged npm scopes and version checks.

### Local module

Copy the target module from its directory. There is no need to copy the gallery CSS, hero image, sibling component, or development tooling.

~~~html
<script type="module" src="./vendor/estuary/tide-plot.js"></script>
<ea-tide-plot hour="8" range="2.8"></ea-tide-plot>
~~~

The copied filename may differ but the module's registered tag stays the same. Serve from HTTP(S), because module loading and origin policy on file:// can behave differently. Module import does not instantiate a host or create a global shared observation object.

### Immutable CDN module

~~~html
<script type="module"
  src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/sample-divider/index.js">
</script>
<ea-sample-divider field="40" lab="40" archive="20"></ea-sample-divider>
~~~

Replace the component slug with an entry in [registry.json](../registry.json), preserving the full immutable digest. The14 module URLs were byte-verified against GitHub source at this exact revision. A pinned GitHub file is not a package release or a live npm availability claim.

### Package subpath

The published GitHub preview supports actual present subpaths, for example the initial tide plot:

~~~js
import "@brajesh31-dev/estuary-archive-ui/tide-plot";
~~~

Each candidate export has a corresponding declaration and direct JavaScript file. Read the actual installed version's manifest, not a different branch's development manifest. Newer source controls are not magically present in v0.1.0.

## Property timing: definition, connection, assignment

A native custom element can be present in document markup before the module finishes loading. Do not mistake a pre-upgrade expando property for a typed value. Wait for definition; if creating a fresh host for programmatic integration, connect it before assigning its initial value because some existing controls initialize from attributes on first connection.

~~~js
await import("./components/current-vane/index.js");
await customElements.whenDefined("ea-current-vane");

const vane = document.createElement("ea-current-vane");
document.body.append(vane);
vane.value = {bearing:180, speed:1.5};
~~~

Configuration supplied by attributes is string-based and normalized by the control. Attribute presence is significant for Boolean attributes such as disabled, sealed or locked; a textual value "false" does not remove the attribute. The documented observed attributes are per control; assigning a property is not the same as adding an arbitrary attribute.

## Controlled updates

Read the full value, replace the relevant public field, and assign a complete validated object. Do not send an incomplete patch in the assumption it will preserve unspecified fields. Most setters normalize missing fields to defaults.

~~~js
const control = document.querySelector("ea-current-vane");
const current = control.value;
control.value = {...current, speed:2.1};
~~~

Programmatic assignment is deliberately silent, not a simulated user event. If an application stores controlled state, it can update its own state directly and call the host setter. Avoid listening to and rewriting on every event unless necessary, since a normalization feedback loop can disturb active pointer interactions.

## Multiple instances

Each component's state is per-element. A module-level constant table describes fictional inputs; mutable selection state belongs to the instance. Values returned by the getter are fresh; collections are copied. A framework can render two controls of the same tag with distinct name attributes in a form and read independent values.

Use one import per tag implementation. Duplicate imports of the same ES module are cached by browsers; the registration guard avoids redefining an existing tag. It does not make two conflicting versions of the same tag safe to load into a single window. Choose a single pinned version per document.

## Framework interop

Estuary is framework-neutral. In React, Vue, Svelte, Angular or a plain DOM application, load the custom-element module on the client. Render the native host with accessible surrounding context, keep a ref to the actual DOM element, attach native listeners for input/change, and set its value after connection. Some server-rendered frameworks need client-only module loading because HTMLElement/customElements are browser APIs. Do not execute browser component registration inside a server runtime without those APIs. The code intentionally has no server-side rendering dependency.

For a React-style integration, attach listeners in an effect and remove them in cleanup rather than depending on a specific framework's synthetic custom-event support. Use the function form of state updates if events drive application model state. Avoid rewriting internal shadow controls.

## Form boundaries and rendering

Style surrounding layout with normal page CSS; internal visual geometry is encapsulated. Host styles like block width and placement can be configured externally, but shadow-internal nodes, class names and CSS variables are not a stable component API. Inline illustration does not depend on an outside stylesheet. Use native focus and state semantics in the surrounding form and label the application purpose visibly.

The component emits no network calls. Posting the resulting FormData to a backend is the consumer's task. Validate all values against the application's domain constraints and authorization. Estuary supports fictional local examples, not actual navigation or laboratory equipment.

See [forms/events](forms-events.md), [accessibility](accessibility.md), [API index](API-INDEX.md) and [troubleshooting](troubleshooting.md).
