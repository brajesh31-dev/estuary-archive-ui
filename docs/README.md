# Estuary Archive developer handbook

This handbook documents the currently implemented **14 independent native controls**. It is written for consumers, maintainers, reviewers and application developers. The historical collection target remains99, but further component creation is paused while the verified repository scope is completed.

## For application developers

| Task | Read |
| --- | --- |
| Choose a control by state and interaction | [API inventory](API-INDEX.md) |
| Copy one runtime or load a pinned immutable CDN file | [Integration](integration.md) |
| Install only a registry version that has actually been published | [Distribution](distribution.md) |
| Work with value getters, setters and application events | [Forms and events](forms-events.md) |
| Inspect a control's own schema and edge cases | [Component API](API-INDEX.md#component-reference) |
| Use keyboard alternatives, test motion and focus | [Accessibility](accessibility.md) |
| Diagnose an element that never registers or submits | [Troubleshooting](troubleshooting.md) |

## For maintainers

Start with [architecture](architecture.md) and [design system](design-system.md). Understand which state is public and which is transient. Use [testing](testing.md) to run the source, declaration and actual hosted browser gates; never change the expected count without counting real registered modules. Read [security model](security-model.md) before reviewing external data, workflows or packaging changes.

The [releasing checklist](releasing.md) distinguishes a code commit, a Pages deployment, a GitHub release asset, a GitHub package version, a staged npm tarball, and a public npm registry package. Do not mark them completed together without independent evidence. [Versioning](versioning.md) describes compatibility boundaries and upgrade handling.

General support and reporting are covered in [SUPPORT](../SUPPORT.md), [CONTRIBUTING](../CONTRIBUTING.md), [SECURITY](../SECURITY.md) and [CODE_OF_CONDUCT](../CODE_OF_CONDUCT.md).

## Verified starting points

- [Live gallery](https://brajesh31-dev.github.io/estuary-archive-ui/) contains 14 implemented controls.
- [Baseline source checkpoint](https://github.com/brajesh31-dev/estuary-archive-ui/commit/990a1b91747705ad82f2d56fb7aeac634887678f) passed browser and strict declaration checks.
- [Pages run 51876793128](https://github.com/brajesh31-dev/estuary-archive-ui/actions/runs/51876793128) verifies the baseline deployment.
- [Existing GitHub package v0.1.0](https://github.com/brajesh31-dev/estuary-archive-ui/pkgs/npm/estuary-archive-ui) contains the first three independent controls.
- The expanded v0.2.0 candidate is distinct from the existing public package. The personal and organization npm scopes are staged and should not be treated as public releases until owner-authorized publishing and registry readback finish.

The handbook links to actual source and existing run history. It does not claim that future versions, scans or releases are completed. All instrument measurements are fictional; do not treat any runtime as a real-world sensor, safety device or legal record validator.
