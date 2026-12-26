# Security model and verified repository settings

Estuary is a client-side interface library for fictional local state. It is intentionally not an operational sensor, network service, authentication system, payment or real-world navigation interface. The code does not connect to actual field equipment.

## Trust boundaries

1. **Consumer data.** Programmatic value input and attribute strings are potentially untrusted. Component normalizers clamp numeric ranges, select known keys and copy arrays. These safeguards are UI integrity measures, not authorization.
2. **Application server.** FormData leaves the local component only if the consuming application submits it. A server must independently validate accepted fields, permission, identity and rate constraints. A disabled UI or ledger seal is not a security proof.
3. **Runtime dependency boundary.** Each public module is one independent JavaScript file with embedded CSS and geometry. Runtime imports, external stylesheet links and direct network calls are rejected by source verification.
4. **Distribution.** Registry tarballs are original code, declarations, allowed developer documentation, manifest and code license only. The gallery, original showcase hero, standalone demo HTML, generated visual assets and deployment workflows are deliberately excluded. Verify actual tarball inventory before publication.
5. **Automation.** Test-only tooling is pinned, source checkout does not persist credentials, and Pages write/id-token permissions are scoped to deployment. Package permissions are used only in the separate authorized publication workflow. Do not expose credentials through logs, examples or package configuration.

~~~mermaid
flowchart LR
    A[Untrusted application input] --> B[Local bounded component state]
    B --> C[Local render / native form]
    C --> D[Consumer application]
    D --> E[Independent server validation and authorization]
    F[Code-only package allowlist] --> B
~~~

*The client-side component is not the validation boundary for a real service. The repository's gallery uses no server and no credentials.*

## Verified repository configuration

At the owner-maintainer checkpoint on 26 December 2026, private vulnerability reporting, security updates, secret scanning and push protection were enabled. Malware alerts and GitHub's built-in default CodeQL setup for JavaScript/TypeScript and GitHub Actions were enabled. The [initial CodeQL run 51878362977](https://github.com/brajesh31-dev/estuary-archive-ui/actions/runs/51878362977) succeeded for both default JavaScript/TypeScript and Actions analyses and zero open code-scanning alerts were observed; zero open Dependabot alerts and zero unresolved secret alerts were also observed.

These are verified point-in-time findings, not a permanent guarantee of security or a claim that every future dependency/package is vulnerability-free. The default CodeQL service remains the security analysis mechanism; avoid duplicating it with a redundant custom advanced workflow. Review new scanner findings and dependency updates whenever code or tooling changes. Test-only package installs used by workflows do not create runtime dependencies. The GitHub Actions dependency configuration preserves a single-main workflow by disabling automatic routine version-update PRs; existing security update settings remain enabled. Maintainers should review legitimate security fixes and pinned-action updates rather than creating automated activity solely for counts.

## Safe public interfaces

Use textContent to render arbitrary text, accept only expected enumerated keys for state and validate numbers before geometry calculations. Avoid HTML strings built from arbitrary consumer values. Keep original-code-only publication rules and never include local credentials, personal data, generated showcase assets, external copyrighted material, internal logs or .npmrc secrets.

The source gate confirms no static/dynamic import, external stylesheet link or direct fetch/XMLHttpRequest/WebSocket use in instrument runtime. It is a useful regression guard, not a full source-code analyzer. Built-in CodeQL and dependency checks complement it.

## Reporting and resolving defects

Read [SECURITY.md](../SECURITY.md) first. Use private reporting for exploitable security defects; do not disclose sensitive reproduction data in public issues. Provide a specific affected module and version, browser/version, minimal local reproduction, observed impact and proposed mitigation if known. Avoid credentials or data belonging to other people.

A maintainer should reproduce the behavior in a controlled local environment, identify how input travels through the normalizer and rendered state, patch the minimal affected path, add a meaningful regression and verify exact source and hosted behavior.

General issues and update suggestions belong in the standard issue forms. Do not issue broad external scanning requests or treat this fictional collection as a real target network. The repository currently has no open legitimate PR/issues at the verified checkpoint, and no artificial issues or pull requests should be created to inflate statistics.

See [testing](testing.md), [releasing](releasing.md), and [contribution rules](../CONTRIBUTING.md).
