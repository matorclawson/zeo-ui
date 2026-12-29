#!/usr/bin/env node
// Builds public/r/<name>.json from registry.json, embedding file contents.
// --check fails when public/r is stale or an item references a missing file.
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'

const root = path.resolve(new URL('..', import.meta.url).pathname)
const check = process.argv.includes('--check')
const registry = JSON.parse(fs.readFileSync(path.join(root, 'registry.json'), 'utf8'))
const names = new Set(registry.items.map((i) => i.name))
const base = registry.registryBase
if (!/^https:\/\/\S+[^/]$/.test(base ?? '')) { console.error('registry.json: registryBase must be an https URL without a trailing slash'); process.exit(1) }
// shadcn resolves bare names against its own registry, so local items are emitted as full URLs.
const addr = (dep) => (names.has(dep) ? `${base}/${dep}.json` : dep)
const outDir = path.join(root, 'public/r')
let bad = 0
const outputs = new Map()
for (const item of registry.items) {
  for (const dep of item.registryDependencies ?? []) {
    if (!names.has(dep) && !/^https?:/.test(dep)) { console.error(`${item.name}: unknown registryDependency ${dep}`); bad++ }
  }
  const files = item.files.map((f) => {
    const p = path.join(root, f.path)
    if (!fs.existsSync(p)) { console.error(`${item.name}: missing file ${f.path}`); bad++; return null }
    return { ...f, content: fs.readFileSync(p, 'utf8') }
  })
  if (files.includes(null)) continue
  outputs.set(`${item.name}.json`, JSON.stringify({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...item, ...(item.registryDependencies ? { registryDependencies: item.registryDependencies.map(addr) } : {}), files }, null, 2) + '\n')
}
const index = JSON.stringify({ name: registry.name, items: registry.items.map((i) => ({ name: i.name, type: i.type, sha256: createHash('sha256').update(outputs.get(`${i.name}.json`) ?? '').digest('hex') })) }, null, 2) + '\n'
outputs.set('registry.json', index)
if (bad) process.exit(1)
if (check) {
  for (const [f, body] of outputs) {
    const p = path.join(outDir, f)
    if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== body) { console.error(`stale: public/r/${f}`); bad++ }
  }
  for (const [f, body] of outputs) {
    for (const dep of JSON.parse(body).registryDependencies ?? []) {
      if (dep.startsWith(`${base}/`) && !outputs.has(dep.slice(base.length + 1))) { console.error(`${f}: dependency ${dep} has no generated item`); bad++ }
    }
  }
  if (bad) process.exit(1)
  console.log(`registry:check ${outputs.size} files current`)
} else {
  fs.mkdirSync(outDir, { recursive: true })
  for (const [f, body] of outputs) fs.writeFileSync(path.join(outDir, f), body)
  console.log(`registry:build wrote ${outputs.size} files`)
}
