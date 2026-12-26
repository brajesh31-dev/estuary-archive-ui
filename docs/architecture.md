# Runtime architecture and contracts

## Design boundary

Estuary Archive is a browser-local custom-element collection, not a monolithic application. The gallery is a showcase that loads multiple independent source modules; the gallery's stylesheet, original hero, README art and environment are not part of any component runtime.

Every public runtime is exactly one ES module containing its own scoped styling, layout, graphic geometry, local interaction logic, domain normalization, event dispatch and form lifecycle. This makes a consumer free to copy a single module without a framework or sibling dependency. Original code-native SVG/CSS visual elements are embedded, not image requests.

## Source organization

~~~text
components/
  <instrument>/
    index.js       # only required runtime
    index.d.ts     # exported typed contract
    demo.html      # standalone interactive educational example
    README.md      # consumer integration guide
    API.md         # exact value and behavioral contract
registry.json      # implemented source inventory and historical target
tools/             # development-only validation
docs/              # maintainer and integration documentation
media/             # separate original fiction gallery art
~~~

The package allowlist is narrower than the repository tree. Packaging includes only approved original runtime code, declaration files, permitted developer documentation, manifest and code license; it does not include gallery, demo HTML, separate visual assets or workflow files.

## The state and render pipeline

~~~mermaid
flowchart TD
    A[Native input or pointer gesture] --> B[Control-specific normalizer]
    B --> C[Instance state]
    C --> D[Shadow DOM / physical visualization]
    C --> E[Labels, readouts and pressed states]
    C --> F[ElementInternals form value]
    C --> G[Host event dispatch]
    H[Programmatic assignment] --> B
    I[Form reset or declared defaults] --> B
~~~

The pipeline expresses an important distinction: a user input is an operation that may update value and emit user events; changing the public value property is a controlled programmatic write and remains silent. The exact timing of input/change events differs across instrument types and is documented per component. Rendering does not read coordinates from a painted illustration to derive a business state; rendering follows the normalized model.

Each instance stores its own mutable state. Shared constant tables are static data describing fictional station observations or known material identifiers. Getter results are copied, including nested arrays. Public value objects are intentionally bounded domains rather than exposed mutable references.

## Registration and lifecycle

The native custom-element registration guard prevents re-registering the same tag if a module is loaded more than once. Browser module loading also caches modules by URL within the document. The guard does not establish version conflict resolution between different incompatible module versions. Choose one tag implementation for a window.

Some components initialize from declared attributes on their first connection. This is why integration examples wait for registration, connect the host, then set initial application state. Native attribute observation, where explicitly implemented, normalizes updated attribute values. Attributes usually establish form-reset defaults, but attribute behavior is defined by the component contract.

A timer or preview must not outlive the host. Beacon Sequence clears its timer when disconnected or disabled. Field Timer clears the interval and preserves a paused state when disconnected or disabled. Ledger Seal cancels its pending hold on disconnect or disable. Other controls have no active external resources; pointer gestures use pointer capture with cancellation behavior as described by their individual API.

## Native form association

The registered host is form-associated and uses ElementInternals. A name attribute sets the FormData key; typically the serialized value is JSON for an object or array, while Ledger Seal's Boolean string is JSON-equivalent. Disabling omits the entry; reset restores defined defaults; history restoration parses through the normalizer. No hidden input mirror is required.

The disabled getter is an interface state, not an application authorization check. A controlled application can assign programmatic values separately from local user activation. Use the [form integration guide](forms-events.md) for event examples and the [security model](security-model.md) for server validation.

## Domain families

- Numeric observation: Tide Plot, Depth Sampler, Survey Brush, Current Vane.
- Ordered/keyed records: Transect Picker, Specimen Carousel, Sediment Strata.
- Conserved and relative state: Sample Divider, Bubble Level.
- Timing or deliberate confirmation: Beacon Sequence, Ledger Seal, Field Timer.
- Spatial counts and comparison: Quadrat Counter, Station Comparator.

These families share architecture principles, not a shared runtime library. Repeated base lifecycle code in early modules is intentional: each module must remain independently copyable. Any future factoring into a build-time source generator must still produce one auditable file per runtime, without changing the public component inventory or violating the dependency-free consumer contract.

## Verification boundary

The source verifier checks exact registry/gallery inventory, syntax and runtime autonomy. Hosted browser tests check the actual visible controls, pointer and keyboard input, state derived from geometry, native form behavior and responsive widths. Strict declaration checks are run before Pages deployment. Separate packaging verification checks the tarball allowlist; security scanning uses GitHub's built-in default CodeQL and dependency/security alerting.

Neither source checks nor test runs are scientific validation or formal accessibility certification. All measurements are fictional and all user state is local. See [testing](testing.md), [design system](design-system.md) and [accessibility](accessibility.md).
