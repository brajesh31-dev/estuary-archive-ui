# Contributing to Estuary Archive UI

Thank you for improving the original interactive instruments. Contributions should make the controls easier to use, more reliable, more accessible, more accurate in their stated fictional contracts or better documented. We prefer a small verified improvement over a large set of untested files.

The active repository completion scope is the fourteen verified standalone controls. The historical99 target is not a request to add new components without the maintainer's current direction. Do not create variations merely to fill a count.

## Standards for a meaningful change

1. Identify an actual issue, limitation or useful capability. Read the relevant component API and current workflow status before opening a report.
2. Preserve the runtime contract: one independent module, scoped styles, original code-native geometry, no runtime imports or remote data dependencies.
3. Normalize input through a clear state model. Expose deliberate events; do not fake user state changes with a decorative animation.
4. Preserve native keyboard paths, accessible labels, visible focus, text state, reduced motion and native form semantics.
5. Test the actual interaction through the standalone example or gallery. Add a non-trivial regression to the browser suite if logic changes.
6. Update the individual API/README or central documentation when public behavior changes. Report limitations honestly.
7. Maintain original-code-only packaging and the single main branch default. Do not attach unrelated files, duplicate source, third-party artwork or hidden credentials.

## Local development

~~~sh
git clone https://github.com/brajesh31-dev/estuary-archive-ui.git
cd estuary-archive-ui
python3 -m http.server 8000
~~~

The application itself needs no runtime dependency install. Use the standalone demos to isolate a specific control. Run:

~~~sh
node tools/verify.mjs
node tools/verify-docs.mjs
node tools/verify-package.mjs
~~~

The hosted verification workflow adds strict TypeScript and real browser testing; see [testing](docs/testing.md) for pinned tool installation and browser instructions. Do not use altered selectors or weakened assertions merely to produce a passing result.

## Interaction and API review

- Use a clearly named custom-element tag and a stable documented value model.
- Bound numeric domains and filter known keys; copy mutable collections.
- Distinguish a real local value change from hover/motion/display-only state.
- Preserve silent programmatic value changes and documented native form reset.
- Where pointer manipulation exists, provide an equally understandable keyboard path.
- Avoid external fonts, image links, stylesheet imports, service calls, shared runtime libraries and framework-specific global state.
- Treat simulated instruments as fictional local controls; do not make misleading real-world measurement or operational claims.

Follow the existing design principles in [design system](docs/design-system.md). A new aesthetic treatment must improve actual use rather than disguise an identical component.

## Issues and pull requests

Create a report only for a genuine, reproducible bug, actionable improvement, meaningful docs issue or security concern. The standard issue forms request an exact component/version, reproduction, expected behavior and actual result. Potential security vulnerabilities should use private reporting as described in [SECURITY](SECURITY.md), rather than public issue forms.

Keep review work focused on the changed path and its related evidence. The project uses a single maintained main branch. External contributors may propose work in their own fork if needed, while maintainers integrate legitimate changes using the repository's current workflow. Do not create empty commits, duplicate issue records, artificial PRs or fake reviews to raise activity counts. Do not bypass security protections to force a merge.

For maintainer direct changes, keep one genuine logical file/path per commit when practical, describe the actual change in its message, and preserve a verified history. Never split one line artificially just to increase commit count.

## Submission checklist

- Clear explanation and a real reproduction or use case.
- Specific runtime/API/docs path affected, without unrelated generated files.
- Source, docs, code-only package and strict type checks passed.
- Actual browser interaction tested at appropriate widths; form reset, disabled and reduced motion covered.
- No copied artwork, outside credentials, private files or unintended registry material.
- Appropriate documentation and test evidence linked.

Do not claim every security issue is fixed or every environment works unless the relevant checks demonstrate it. The maintainer should reproduce changes, evaluate validity and request corrections if necessary.

## Documentation and publication roles

Docs should distinguish source count, deployed gallery, published package/version and candidate archives. Package publishing and new release tags are owner/maintainer operations requiring the proper registry scope, explicit code-only inventory and verified destination. Do not publish a staged version or work around owner 2FA. See [releasing](docs/releasing.md) and [distribution](docs/distribution.md).

The [code of conduct](CODE_OF_CONDUCT.md) applies to project discussions and contributions. For support, read [SUPPORT](SUPPORT.md).
