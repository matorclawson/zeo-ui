# zeo-ui

The one shared ZEO Brutalist design system. Work on your own fork branch
(`matorclawson/zeo-ui`); never self-merge, push to main, deploy or touch credentials.
Commits carry the applicable standalone `sow:` line (zeroemployee-SOW-186).

- Uniformity rule: product apps may override only `--zeo-accent`, `--zeo-accent-fg`
  and `--zeo-accent-soft` (ink-on-accent WCAG AA). Nothing else varies per product.
- Raw colors, radii and shadows live only in `src/styles/zeo-brutalist.css`
  (`npm run check:tokens`). No gradients, blur, rounded corners or raster art.
- Installs, builds and browser checks run on the admitted Linux venue only, never on
  the Mac mini. Keep a CHANGELOG entry per change.
- Every new input or dependency version needs its own review; do not float versions.
