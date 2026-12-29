#!/usr/bin/env node
// Forbidden house classes (anti-slop). Zero dependencies.
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(new URL('..', import.meta.url).pathname)
const forbidden = [/\bblur-/, /\bbackdrop-blur/, /\bshadow-(?:sm|md|lg|xl|2xl)\b/, /\banimate-pulse\b/, /\bopacity-(?:[1-4]0)\b/]
const out = []
;(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) walk(p)
    else if (/\.tsx$/.test(e.name)) out.push(p)
  }
})(path.join(root, 'src'))
let bad = 0
for (const f of out) fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
  for (const re of forbidden) if (re.test(line)) { bad++; console.error(`${path.relative(root, f)}:${i + 1}: forbidden class ${re}`) }
})
if (bad) { console.error(`check-classes: ${bad} violation(s)`); process.exit(1) }
console.log(`check-classes: ${out.length} files clean`)
