# Estuary Archive UI

**The quiet edge of water.**  
A collection of original, dependency-free native web controls by **Brajesh Kumar**, inspired by a coastal field observatory, weathered brass instruments, tidal charts and handwritten field records.

[🌊 Open the live instrument gallery](https://brajesh31-dev.github.io/estuary-archive-ui/) · [Source registry](registry.json) · [Developer documentation](docs/README.md) · [GitHub Packages](https://github.com/brajesh31-dev/estuary-archive-ui/pkgs/npm/estuary-archive-ui) · [Releases](https://github.com/brajesh31-dev/estuary-archive-ui/releases)

![A fictional coastal field-station workbench with a brass compass, specimen jar and hand-drawn chart beside a rain-streaked window](https://brajesh31-dev.github.io/estuary-archive-ui/media/coastal-archive.webp)

*Original fictional field station artwork, commissioned for this repository's showcase. The image is separate from the component runtime and registry tarballs. See [artwork provenance and exclusions](ARTWORK.md).*

## Contents

- [What the project is](#what-the-project-is)
- [Current scope and distribution status](#current-scope-and-distribution-status)
- [Interactive component inventory](#interactive-component-inventory)
- [Quick start](#quick-start)
- [Installation and distribution](#installation-and-distribution)
- [Native forms and typed state](#native-forms-and-typed-state)
- [How the interaction pipeline works](#how-the-interaction-pipeline-works)
- [Design and accessibility](#design-and-accessibility)
- [Local development and verification](#local-development-and-verification)
- [Developer documentation map](#developer-documentation-map)
- [Security, contribution and support](#security-contribution-and-support)
- [Versioning, licensing and artwork](#versioning-licensing-and-artwork)

## What the project is

Estuary Archive transforms application controls into tangible, physical-feeling instruments. Each control has a small original visual scene and a narrowly defined value contract. The goal is not a collection of ordinary cards decorated with marine imagery: the instrument's actual geometry or action must respond to the same state that a consumer can read, assign, serialize and test.

For example:

- A chart brush cannot cross its endpoints; its highlighted interval and mean are calculated from actual bounded values.
- A sample divider redistributes its remaining portions to conserve exactly 100 units, rather than displaying three independent decorative progress bars.
- A specimen wheel has independent selection and a local seal/unseal interlock. Its rotation is a consequence of the chosen key.
- A local countdown uses a monotonic clock, preserving elapsed time across pause/resume.
- A ledger stamp commits only after a deliberate hold or equivalent explicit review-and-confirm interaction.

Every public component runtime is **one self-contained ES module**. Each registers a native custom element, uses an isolated shadow DOM, includes its own styling and original code-native SVG/CSS geometry, and exposes real application state. No shared runtime, external stylesheet, remote image, framework dependency, remote dataset, bundled font, API token or hidden service is required.

The scope is deliberately browser-local and fictional. Estuary does not receive live tide levels or instrument data, control equipment, authenticate a user, make legal seals, or calculate real navigational safety. Use the components as interface primitives and fictional simulations.

## Current scope and distribution status

| Surface | Verified state |
| --- | --- |
| Live gallery / source | **14 original independent controls**, all verified at the current source checkpoint |
| Historical planning target | 99 controls, randomly selected once from 30–300. This is a planning count, not a claim of completed controls; further expansion is paused while this repository is completed. |
| Verified release deployment | [Pages run 51881062775](https://github.com/brajesh31-dev/estuary-archive-ui/actions/runs/51881062775) at the [release source](https://github.com/brajesh31-dev/estuary-archive-ui/commit/3e27eef982ae196863b0cd3910ad903fe3972e95) |
| Public GitHub Packages | [15 public packages](https://github.com/brajesh31-dev?tab=packages&repo_name=estuary-archive-ui): one umbrella and 14 independent controls at 0.2.0 preview; earlier 0.1.0 retained |
| GitHub Releases | [v0.2.0 umbrella](https://github.com/brajesh31-dev/estuary-archive-ui/releases/tag/v0.2.0) plus [14 individual component previews](https://github.com/brajesh31-dev/estuary-archive-ui/releases), each with archive, hash evidence and checksum |
| npm.js staged scopes | 30 versions submitted and registry hash-verified, 15 each under `@brajesh31` and `@brajesh31-dev`; separate owner approval required before npm public availability |
| jsDelivr | All 14 immutable module URLs byte-verified at baseline and the [npm stage source](https://github.com/brajesh31-dev/estuary-archive-ui/commit/daab2d53bc6e77d6bfe8777e98d846ad5107a60f); npm-backed CDN awaits public npm approval |
| Community | [Discussions](https://github.com/brajesh31-dev/estuary-archive-ui/discussions), six categories; issue and PR templates; sole `main` branch |

See [versioning and distribution](docs/distribution.md) for installation channels and the difference between source, gallery, staged archives and actual package publication. The [delivery matrix](docs/delivery-matrix.md) lists the umbrella package and all 14 independent component package names, release tags and immutable CDN links; the recorded status distinguishes published GitHub versions from npm stages. The GitHub repository remains the source of truth for code and verified run history.

## Interactive component inventory

Every row is a working control with its own runtime, declaration file, demo and developer API guide. Select the standalone demo to exercise that specific control without loading the rest of the gallery.

| ID | Instrument | State and actual response | Demo | API |
|---|---|---|---|---|
| EA-01 | Tide Plot | Hour + amplitude drive a periodic synthetic waveform, cursor and height. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/tide-plot/demo.html) | [API](components/tide-plot/API.md) |
| EA-02 | Depth Sampler | Bounded depth and last-five ordered sample log. Animated bottle follows selected depth. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/depth-sampler/demo.html) | [API](components/depth-sampler/API.md) |
| EA-03 | Transect Picker | Ordered unique station keys drive an actual connected route. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/transect-picker/demo.html) | [API](components/transect-picker/API.md) |
| EA-04 | Survey Brush | Two endpoints cannot cross; selected region, length and calculated mean respond. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/survey-brush/demo.html) | [API](components/survey-brush/API.md) |
| EA-05 | Specimen Carousel | Keyed selection drives original rotating wheel; sealed state interlocks editing. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/specimen-carousel/demo.html) | [API](components/specimen-carousel/API.md) |
| EA-06 | Current Vane | Bearing and magnitude drive polar vector and moving local flow traces. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/current-vane/demo.html) | [API](components/current-vane/API.md) |
| EA-07 | Sample Divider | Three linked integer portions always total100; actual balance tilt and fill. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/sample-divider/demo.html) | [API](components/sample-divider/API.md) |
| EA-08 | Sediment Strata | Ordered four-layer record with actual rendered order and cumulative depths. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/sediment-strata/demo.html) | [API](components/sediment-strata/API.md) |
| EA-09 | Beacon Sequence | Eight-frame Boolean sequence, bounded timing and explicit local playback. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/beacon-sequence/demo.html) | [API](components/beacon-sequence/API.md) |
| EA-10 | Ledger Seal | Deliberate local Boolean commit: hold700ms or explicit review/confirm. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/ledger-seal/demo.html) | [API](components/ledger-seal/API.md) |
| EA-11 | Quadrat Counter | Sixteen spatial labels produce real classification counts and occupied coverage. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/quadrat-counter/demo.html) | [API](components/quadrat-counter/API.md) |
| EA-12 | Station Comparator | Two independent dataset keys drive three comparisons and B−A deltas. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/station-comparator/demo.html) | [API](components/station-comparator/API.md) |
| EA-13 | Bubble Level | Raw two-axis input plus tare reference produces actual relative offsets. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/bubble-level/demo.html) | [API](components/bubble-level/API.md) |
| EA-14 | Field Timer | Monotonic local countdown, pause/resume and completion event. | [Demo](https://brajesh31-dev.github.io/estuary-archive-ui/components/field-timer/demo.html) | [API](components/field-timer/API.md) |

![Diagram showing five control families: numeric observation, selection and ordering, constrained state, local sequencing and calibration](https://raw.githubusercontent.com/brajesh31-dev/estuary-archive-ui/main/docs/diagrams/control-families.svg)

*Control family map. Different domains and state contracts make the instruments independently useful; a new color or texture is not a new control.*

## Quick start

### Open the gallery without installing

Visit the [live Pages gallery](https://brajesh31-dev.github.io/estuary-archive-ui/). Every instrument can be operated in the collection or opened independently through its standalone demonstration.

### Copy one runtime

Clone the source and run a simple local static server. The repository requires no application build or dependency install for the gallery itself.

~~~sh
git clone https://github.com/brajesh31-dev/estuary-archive-ui.git
cd estuary-archive-ui
python3 -m http.server 8000
~~~

Open `http://localhost:8000`. For an app that only needs the tide plot, copy `components/tide-plot/index.js` into the app and load the module:

~~~html
<script type="module" src="./components/tide-plot/index.js"></script>
<ea-tide-plot hour="6" range="2.4" name="observation"></ea-tide-plot>
~~~

The custom element registers itself; there is no app initialization framework. Every control has an independent module path in [registry.json](registry.json). Select only the controls you need, not the whole archive.

## Installation and distribution

### Immutable CDN: available for all 14 verified runtimes

Use a GitHub-backed jsDelivr path pinned to the verified source commit, not a changing main-branch URL:

~~~html
<script type="module"
  src="https://cdn.jsdelivr.net/gh/brajesh31-dev/estuary-archive-ui@990a1b91747705ad82f2d56fb7aeac634887678f/components/tide-plot/index.js">
</script>
<ea-tide-plot></ea-tide-plot>
~~~

Replace `tide-plot` with a slug from the component registry. All fourteen paths at this immutable commit were checked against the exact GitHub source bytes. This is a GitHub-backed CDN delivery path, not an npm delivery claim. The pinned version preserves reproducibility if the default branch later changes.

### Verified GitHub Packages previews

The original public v0.1.0 remains available (three controls). The published v0.2.0 umbrella contains all 14, and every independent component has a matching GitHub package. Install either versioned package form:

~~~sh
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/estuary-archive-ui@0.2.0
# One independent package instead of the umbrella:
npm install --registry=https://npm.pkg.github.com @brajesh31-dev/estuary-archive-ui-tide-plot@0.2.0
~~~

~~~js
import "@brajesh31-dev/estuary-archive-ui/tide-plot";
~~~

GitHub Packages may require a valid npm client authentication context with appropriate package-read permission. Credentials are not a part of this project. Use the official GitHub Packages configuration guidance. An immutable CDN module or local source copy does not depend on the package registry.

### npm.js staged versions (not an availability claim)

All 30 original-code v0.2.0 archives were built, installed offline and submitted to npm staging under the verified personal `@brajesh31` and existing organization `@brajesh31-dev` scopes. Registry stage listings confirmed all 30 exact package names, versions and archive hashes. The umbrella contains 14 controls; each independent package contains one. Public npm availability remains contingent on the separate owner 2FA approval; staging alone is not publication.

Only after the package/version has been verified public, the expected commands are:

~~~sh
npm install @brajesh31/estuary-archive-ui@0.2.0
# or the organization scope, after its version is verified:
npm install @brajesh31-dev/estuary-archive-ui@0.2.0
~~~

Do not treat staged versions as public npm availability. The [distribution guide](docs/distribution.md) explains how to verify each registry, CDN route, and release.

## Native forms and typed state

Each host exposes a normalized `value` field and a read-only disabled getter. Components use ElementInternals to participate in native FormData. The controls do not use hidden input proxies or require a framework.

~~~html
<script type="module" src="./components/sample-divider/index.js"></script>
<form id="survey">
  <ea-sample-divider name="allocation"
    field="40" lab="40" archive="20"></ea-sample-divider>
  <button type="reset">Restore defaults</button>
  <button type="submit">Read sample</button>
</form>
~~~

~~~js
const form = document.getElementById("survey");
const divider = form.querySelector("ea-sample-divider");
await customElements.whenDefined("ea-sample-divider");

divider.addEventListener("input", () => {
  // Immediate UI feedback during an interactive change.
  console.log(divider.value);
});

divider.addEventListener("change", () => {
  // Persist a normalized application snapshot when the interaction commits.
  console.log(divider.value);
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const encoded = new FormData(form).get("allocation");
  const allocation = encoded === null ? null : JSON.parse(encoded);
  // Validate data in the real application before persistence.
  console.log(allocation);
});
~~~

Each control exports its named custom element class and declaration contract. A consuming TypeScript application can use the HTMLElementTagNameMap declarations for host typing. For example, after loading the source module:

~~~ts
const control = document.querySelector("ea-sample-divider")!;
const total = control.value.field + control.value.lab + control.value.archive;
~~~

The getter returns a normalized snapshot; nested array state is copied. Setters normalize or reject invalid domain values as documented in each [component API guide](docs/API-INDEX.md). Programmatic writes do not synthesize user input/change events. A disabled fieldset or disabled attribute excludes the control from FormData. Form reset restores each component's declared defaults.

## How the interaction pipeline works

~~~mermaid
flowchart LR
    A[Pointer or native keyboard input] --> B[Normalize and enforce domain invariant]
    B --> C[Independent component state]
    C --> D[Scoped visual geometry]
    C --> E[Accessible text and native control feedback]
    C --> F[ElementInternals serialized form value]
    C --> G[input / change event on host]
    H[Programmatic value] --> B
    I[Form reset / disable] --> B
~~~

*Conceptual relationship of state, rendering, forms and events. Not all controls emit both events on every intermediate movement; the component API documents precise timing. Programmatic changes are silent.*

The host state is the center of the implementation. Rendering is derived from it; painted values never become a hidden source of truth. Domain-specific rules live in each module, while native form and event semantics create a familiar integration contract. Because each module is self-contained, consumers can copy one control without bringing in adjacent controls or the gallery.

![Original architecture diagram connecting input, domain state, physical visual, accessibility, FormData, and event subscribers](https://raw.githubusercontent.com/brajesh31-dev/estuary-archive-ui/main/docs/diagrams/runtime-pipeline.svg)

*An original code-native diagram of the runtime boundaries. The gallery image, README diagrams and deployment files are outside the registry runtime archive.*

Read the detailed [runtime architecture](docs/architecture.md) and [integration patterns](docs/integration.md).

## Design and accessibility

The design language is restrained: pale archival paper, deep sea-green instrument faces, brass and frosted sea-glass tones, small functional annotations, tactile movement, and original geometric texture. The physical metaphor must help the user understand what a control does, rather than concealing its value.

- **Motion describes state.** A wheel rotates because its key changes; a bottle moves because depth changes; a stamp completes only after a deliberate action.
- **Text and geometry agree.** Numeric readouts, selection labels and visual feedback derive from the same state.
- **Native semantics first.** Real buttons, sliders and select elements provide keyboard access rather than a simulated mouse-only surface.
- **Reduced motion.** Decoration is removed or restrained while controls preserve the same value semantics. Explicit timer or light-pattern playback remains user-directed, not automatically launched.
- **Accessible alternatives.** For ordered layers, keyboard move buttons accompany direct pointer dragging. For the ledger hold, explicit review and confirm are available. For polar or chart gestures, labeled native controls provide direct keyboard operation.

We test critical interactions and responsive layout; this is not a claim of a formal WCAG conformance certification. Read [accessibility guide](docs/accessibility.md) and [design principles](docs/design-system.md) for known limitations, controls, and an evaluation procedure.

## Local development and verification

For a repository contributor:

~~~sh
# No runtime dependency install is needed for any instrument.
node tools/verify.mjs

# Run documentation and package inventory checks when available in this revision.
node tools/verify-docs.mjs
node tools/verify-package.mjs
~~~

The source gate confirms that every registry entry has a module, declaration, demo and guide, the actual gallery count is accurate, and the runtime has no static/dynamic imports, external stylesheet dependency or direct network call. It also checks module syntax.

The hosted Pages workflow additionally installs pinned test-only tooling, runs strict TypeScript checks against every declaration, executes the browser suite at desktop/mobile widths with reduced motion, and packages the verified static gallery artifact. No gate is disabled just to make a build pass.

The browser suite exercises actual chart movement, sample capture, ordered routes, non-crossing ranges, selection interlocks, polar dragging, mass conservation, draggable strata, local timers, confirmation cancellation, data coverage and signed comparison. It also checks independent form serialization, reset, disabled behavior, and responsive document width. This is runtime evidence rather than a source-only claim.

More detail, including test limitations and evidence conventions, is in the [testing guide](docs/testing.md) and [release checklist](docs/releasing.md).

## Developer documentation map

| Topic | Reference |
|---|---|
| Search all developer material | [Documentation index](docs/README.md) |
| Full API directory | [API index](docs/API-INDEX.md) |
| Runtime design and contracts | [Architecture](docs/architecture.md) |
| Stable interop and property timing | [Integration](docs/integration.md) |
| Form semantics and events | [Forms and event patterns](docs/forms-events.md) |
| Keyboard, focus, motion and known constraints | [Accessibility](docs/accessibility.md) |
| Original surfaces, animation and design | [Design system](docs/design-system.md) |
| Reproduction and automated evidence | [Testing](docs/testing.md) |
| Runtime trust boundary and responsible reporting | [Security model](docs/security-model.md) |
| Installation, CDN, version scope and registry status | [Distribution](docs/distribution.md) |
| Compatibility, upgrade notes | [Versioning](docs/versioning.md) |
| Operational release gates | [Releasing](docs/releasing.md) |
| Common issues and diagnosis | [Troubleshooting](docs/troubleshooting.md) |
| How to contribute | [Contributing](CONTRIBUTING.md) |
| How to obtain help | [Support](SUPPORT.md) |
| Project conduct | [Code of conduct](CODE_OF_CONDUCT.md) |

## Security, contribution and support

The repository uses the default single main branch. Review changes against actual component behavior and tests, not quantity targets. New issues and pull requests should represent real defects or useful improvements; do not create filler records merely to increase statistics.

Private vulnerability reporting, secret scanning/push prevention and dependency/security updates are enabled as verified owner repository settings. Malware alerts and GitHub's built-in default CodeQL configuration were enabled as additional protection; the [initial CodeQL run 51878362977](https://github.com/brajesh31-dev/estuary-archive-ui/actions/runs/51878362977) for JavaScript/TypeScript and GitHub Actions completed successfully, with zero open CodeQL alerts at the verified checkpoint. Zero open Dependabot alerts and zero unresolved secret alerts were also observed. These are point-in-time findings, not a permanent zero-vulnerability claim. We use explicit security rules for the original runtime and inspect dependency or packaging changes. See [SECURITY.md](SECURITY.md) and [security model](docs/security-model.md).

General questions, reproduction guidance and bug-report requirements are explained in [SUPPORT.md](SUPPORT.md) and [CONTRIBUTING.md](CONTRIBUTING.md). Please observe the [code of conduct](CODE_OF_CONDUCT.md). Public issue templates are for reproducible non-sensitive bugs and constructive proposals. Report potential vulnerabilities privately rather than disclosing exploit details, secrets or private information in a public thread.

## Versioning, licensing and artwork

The existing public v0.1.0 contains three controls. The public GitHub v0.2.0 preview provides all 14 in an umbrella and independent releases; the corresponding 30 npm versions are staged, awaiting owner approval. No dependency or installation claim is made based merely on source manifests or dry-run output.

Original software and original code-native visual geometry are MIT-licensed under [LICENSE](LICENSE). The fictional hero photograph and gallery illustration assets are explicitly separate from code distribution. Registry packages exclude the hero, gallery, demos and standalone gallery diagrams. Developer documentation and declarations may be included in code distributions as allowed by the package manifest. See [ARTWORK.md](ARTWORK.md) and [distribution](docs/distribution.md).

**Bibliographic context:** the controls are original interface experiments, not replicas of a manufacturer's product or real-world station apparatus. All numbers and records presented are deterministic local examples for interaction development. They are not a substitute for real observations, engineering analysis or authoritative operational guidance.
