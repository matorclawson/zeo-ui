#!/usr/bin/env node
// WCAG contrast check over the theme's real values. Zero dependencies.
import fs from 'node:fs'

const css = fs.readFileSync(new URL('../src/styles/zeo-brutalist.css', import.meta.url), 'utf8')
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}
const rootVar = (name) => new RegExp(`:root\\s*{[^}]*?${name}:\\s*(#[0-9a-fA-F]{6})`, 's').exec(css)?.[1]
const ink = rootVar('--zeo-ink')
const paper = rootVar('--zeo-paper')
const bone = rootVar('--zeo-bone')
const ink2 = rootVar('--zeo-ink-2')
const fg = rootVar('--zeo-accent-fg')
const pairs = [
  ['ink on paper', ink, paper, 4.5],
  ['ink on bone', ink, bone, 4.5],
  ['ink-2 on bone', ink2, bone, 4.5],
  ['ink-2 on paper', ink2, paper, 4.5],
  ['paper on ink', paper, ink, 4.5],
  ['focus ring (ink) on bone', ink, bone, 3],
  ['focus ring (ink) on paper', ink, paper, 3],
]
for (const m of css.matchAll(/\[data-zeo-app="([a-z]+)"\]\s*{\s*--zeo-accent:\s*(#[0-9a-fA-F]{6});\s*--zeo-accent-soft:\s*(#[0-9a-fA-F]{6});/g)) {
  pairs.push([`${m[1]} accent-fg on accent`, fg, m[2], 4.5])
  pairs.push([`${m[1]} ink on accent-soft`, ink, m[3], 4.5])
}
const base = rootVar('--zeo-accent')
pairs.push(['base accent-fg on accent', fg, base, 4.5])
let failed = 0
for (const [name, a, b, min] of pairs) {
  const r = ratio(a, b)
  const ok = r >= min
  if (!ok) failed++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${r.toFixed(2).padStart(5)}:1 (min ${min}) ${name}`)
}
if (failed) {
  console.error(`contrast: ${failed} pair(s) below minimum`)
  process.exit(1)
}
