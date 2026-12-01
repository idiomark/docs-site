# Security Policy

## Reporting

Report vulnerabilities privately via [GitHub Security Advisories](https://github.com/idiomark/docs-site/security/advisories/new) — do not open a public issue.

## Scope

This repository builds idiomark.org (the product site and documentation):

- `docs/` — published documentation content
- `src/`, `static/` — site components and assets
- `.github/workflows/` — the GitHub Actions deploy pipeline

Report: content that leaks credentials or real user data, injectable
markdown/HTML in docs, or pipeline changes that could publish attacker-
controlled content. Docs bugs (typos, stale instructions) can go through
a normal issue or PR.
