# Security policy

## Supported versions

Security fixes go into the latest release of `@squonkstack/ui` and
`@squonkstack/ui-mcp`, which are always published together at the same version.
Upgrade to the latest version within your major to receive them.

| Version      | Supported |
| ------------ | --------- |
| 1.x (latest) | Yes       |
| Older        | No        |

## Reporting a vulnerability

Please don't open a public issue for a security problem.

Report it privately through GitHub:
[**Report a vulnerability**](https://github.com/squonkstack/ui/security/advisories/new).
Include the affected package and version, what an attacker could do, and the
steps or a minimal reproduction.

What to expect:

- An acknowledgement within 3 working days.
- An assessment, and a plan or a reason if we don't consider it a
  vulnerability, within 10 working days.
- A fix released to npm, then a published GitHub security advisory that credits
  you, unless you'd rather not be named.

## Scope

In scope: the published packages, including the `npx @squonkstack/ui` and
`@squonkstack/ui-mcp` setup commands (which edit files in your app) and the
MCP server, and the documentation site at ui.squonkstack.io.

Out of scope: vulnerabilities in dependencies that we don't call in a vulnerable
way (report those upstream), and issues that need an already-compromised machine.

## Verifying a release

Every version is published from GitHub Actions with
[npm provenance](https://docs.npmjs.com/generating-provenance-statements).
Run `npm audit signatures` in your app to check that the installed packages were
built from this repository.
