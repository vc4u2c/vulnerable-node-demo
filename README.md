# Vulnerable Node demo

A small product catalog API with deliberately vulnerable **lodash 4.17.20** and **minimist 1.2.5** dependencies. This is the target repository for the sibling **github-action-codex** vulnerability hub.

This localhost-only training app intentionally includes outdated dependencies in its reset baseline. Do not deploy it or use it with real data.

## SonarQube exercise

[SonarQube Cloud](https://sonarcloud.io/dashboard?id=vc4u2c_vulnerable-node-demo) scans the source on GitHub. The reset baseline includes a weak digest for a fixed string in `src/demo-integrity.mjs`. Only its offline test imports the fixture. It has no route, network, user input, credentials or production security role. The hub requests a separate source fix through Codex and checks the proposed digest independently. Use the hub reset workflow to repeat both exercises.

## GitHub Actions

[Start the guided demo](https://vc4u2c.github.io/github-action-codex/) or [open Application CI](https://github.com/vc4u2c/vulnerable-node-demo/actions/workflows/ci.yml). The demo requires only a browser. GitHub hosts the application tests, workflow runs and dashboard.

For [SonarQube OIDC setup](https://github.com/vc4u2c/github-action-codex/blob/main/docs/setup.md#sonarqube-oidc-on-github-actions), enable secretless analysis in SonarQube first. Run Application CI on `main` with **Check SonarQube OIDC only** selected. This check exchanges a GitHub identity for a short-lived analysis token without scanning code. After it succeeds, switch off SonarQube automatic analysis for this project, set the application repository variable `SONAR_OIDC` to `true` and run Application CI again with the check box clear. Keep only one analysis method enabled.

## Optional development

Requires Node.js 22 or newer.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm start
```

On Windows PowerShell, use npm.cmd if npm.ps1 is blocked.

- http://127.0.0.1:3000/health
- http://127.0.0.1:3000/api/products
- http://127.0.0.1:3000/api/products?category=Office&sort=price

Use npm start -- --port=3001 to select a different port.

## How remediation works

The central hub reads the committed manifests and runs npm audit, registers findings in its own GitHub Issues, and runs Codex with its remediation skill when requested. Verified fixes arrive here as PRs.

Application CI tests behavior on pushes and PRs. Existing dependency findings deliberately do not fail the baseline application tests. The central remediation gate independently checks that the selected advisory is removed and no new advisory identities appear.

After a PR is merged to main, a separate notification job requests a hub scan. It uses HUB_REPOSITORY, NOTIFIER_APP_ID, and NOTIFIER_APP_PRIVATE_KEY as described in the hub's docs/setup.md. That job checks out no application code.

The register closes a finding only after a successful default-branch rescan confirms it is gone. The central hub owns the dashboard, register, scanning utilities, and skill; this repository owns the application and its tests.

To repeat the demo after fixing it, run **Reset demo** in the central hub and merge its reset PR. It restores the pinned vulnerable manifests, source, and tests while preserving this repository’s workflows and documentation. The next scan reopens the same central issue. For a local rehearsal that leaves this checkout unchanged, use **npm run demo:reset** and **npm run demo:fix** from the hub.
