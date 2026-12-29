# zeo-ui

The one ZEO Brutalist design system: tokens, shadcn/ui-skinned components, registry and
a lookdev gallery. Every ZEO web product (zeroemployee.org, OpenAgentInbox, OpenPassword,
HarnessDoctor, OpenDynamics, Nonlinear) consumes it and looks and behaves identically.

**Uniformity rule (Operator):** apps may override only `--zeo-accent`, `--zeo-accent-fg`
and `--zeo-accent-soft`, with ink-on-accent at WCAG AA. Layout shell, borders, shadows,
radius, typography, focus rings, dialogs, tables and security/updates/login patterns stay
identical.

Status: Gate 3 scaffold, not released. Proposal documents: zeo-site `docs/design/GATE-1-*`
and `GATE-2-*`. License: undecided (pending the Architect/Operator ruling); no license
file is shipped yet.

## Checks

`npm run qa` runs three dependency-free checks: `check:tokens` (raw hex, radius, arbitrary
shadows and gradients only in the theme file), `check:contrast` (WCAG pairs from the real
theme values, including each app accent) and `check:classes` (forbidden house classes).
axe-core over the gallery and the registry build are the next items. Builds and installs
run on the admitted Linux venue only, not on the Mac mini.

## Gallery

`npm run dev`, then use the product buttons to switch accent over identical components.
