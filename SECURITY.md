# Security policy

Estuary Archive UI is an original browser-local set of fictional interface controls. It has no live sensor, private dataset, device-control service, remote API, login or real-world measurement guarantee. The runtime is deliberately independent, containing original JavaScript, scoped styles and local visual geometry.

## Supported reporting scope

Report a suspected vulnerability affecting the current source or an identifiable released version. Include the affected component/tag, exact source commit or version, browser/version and a minimal local reproduction. Avoid disclosing user credentials, third-party private records, personal data or sensitive exploit details in a public issue.

Security reports may concern an unsafe state transition, DOM injection in a consumer-controlled input path, unwanted runtime network request, credential leak, dependency or workflow permission issue, or packaging of unintended assets. An ordinary visual bug, inaccurate fictional dataset or expected user-permission limitation is not automatically a security vulnerability; use the standard support/issue process for it.

## Private reporting

Use the repository's private vulnerability reporting feature under the Security tab when enabled. It has been verified enabled at the owner checkpoint. If the feature is unavailable, use an established private maintainer communication route rather than opening a public issue with exploit details. Do not send secrets or private records. We cannot guarantee a specific response SLA; a clear minimal reproduction and impact explanation helps the maintainer triage.

A responsible report includes:

- affected component and exact revision or package version;
- reproduction steps with fictional sample values;
- impact and preconditions;
- relevant console errors or focused evidence, with sensitive data removed;
- suggested mitigation if known;
- whether the issue may affect registry packaging, workflow access or other delivery channels.

Do not test by accessing another user's account, sending unwanted network traffic, attacking a service or attempting to bypass credentials or security protections. Local controlled tests are preferred.

## Response procedure

The maintainer should first contain sensitive details privately. Reproduce the issue in a controlled environment, identify the relevant source/normalizer path, assess impact, keep the minimal correction isolated, add a meaningful regression test, and verify exact source and browser behavior. If a package or release is affected, coordinate version correction and disclose only appropriate sanitized information after verification.

Do not merge unrelated changes or close a valid issue merely to reduce the count. Do not claim a vulnerability is fixed until a verified patch or mitigation has been reviewed. If a report is not a vulnerability, explain the applicable local state boundary without exposing private information.

## Verified security settings and test limits

At the owner checkpoint on 26 December 2026, private reporting, secret scanning and push protection, security updates, malware alerts and built-in default CodeQL for JavaScript/TypeScript and GitHub Actions were enabled. The [initial CodeQL run 51878362977](https://github.com/brajesh31-dev/estuary-archive-ui/actions/runs/51878362977) succeeded; zero open code-scanning alerts, zero open Dependabot alerts and zero unresolved secret alerts were observed. Review current scanner results after every meaningful change. This is point-in-time evidence, not a permanent zero-vulnerability guarantee.

The project also enforces code-only package inventory and a source regression guard against external runtime dependencies. Pinned development tools and scoped deployment permissions reduce supply-chain exposure, but no automated scanner provides a complete guarantee. See [security model](docs/security-model.md), [testing](docs/testing.md), [distribution](docs/distribution.md) and [releasing](docs/releasing.md).

## Trust boundary

Input normalization keeps the browser UI internally consistent but does not replace application authorization or server-side validation. Consumer systems must validate all values before storage, state changes or external operations. Local UI locks, seals, timers and fictional readings are not real authentication, record validation, sensor calibration or navigation guidance.
