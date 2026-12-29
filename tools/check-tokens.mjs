#!/usr/bin/env node
// Raw values may live only in the theme file. Zero dependencies.
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(new URL('..', import.meta.url).pathname)
const theme = path.join(root, 'src/styles/zeo-brutalist.css')
const skip = new Set(['node_modules', 'dist', '.git', 'public'])
const files = []
;(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (skip.has(e.name)) continue
    const p = path.join(d, e.name)
    if (e.isDirectory()) walk(p)
    else if (/\.(tsx?|css|html)$/.test(e.name) && p !== theme) files.push(p)
  }
})(path.join(root, 'src'))
const rules = [
  [/#[0-9a-fA-F]{3,8}\b/, 'raw hex color'],
  [/\b(?:rgb|hsl|oklch)a?\(/, 'raw color function'],
  [/\brounded(?:-[a-z0-9]+)?\b/, 'rounded utility (radius is 0)'],
  [/\bshadow-\[/, 'arbitrary shadow'],
  [/\b(?:bg|from|to|via)-(?:gradient|linear|radial|conic)/, 'gradient'],
]
let bad = 0
for (const f of files) {
  fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    for (const [re, why] of rules) if (re.test(line)) { bad++; console.error(`${path.relative(root, f)}:${i + 1}: ${why}: ${line.trim()}`) }
  })
}
if (bad) { console.error(`check-tokens: ${bad} violation(s)`); process.exit(1) }
console.log(`check-tokens: ${files.length} files clean`)
