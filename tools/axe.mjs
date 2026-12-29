#!/usr/bin/env node
// axe-core over the built gallery, once per product accent. Needs CHROME env var (admitted Linux venue).
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright-core'
import { serve } from './serve.mjs'

const root = path.resolve(new URL('../dist', import.meta.url).pathname)
const chrome = process.env.CHROME
if (!chrome) { console.error('axe: set CHROME to the admitted browser binary'); process.exit(2) }
const axeSrc = fs.readFileSync(path.resolve(new URL('../node_modules/axe-core/axe.min.js', import.meta.url).pathname), 'utf8')
const apps = ['zeroemployee', 'openagentinbox', 'openpassword', 'harnessdoctor', 'opendynamics', 'nonlinear']
const { srv, port } = await serve(root)
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] })
let bad = 0
for (const app of apps) {
  const page = await browser.newPage()
  await page.goto(`http://127.0.0.1:${port}/?app=${app}`)
  await page.addScriptTag({ content: axeSrc })
  const r = await page.evaluate(() => globalThis.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] }))
  for (const v of r.violations) { bad++; console.error(`${app}: ${v.id} (${v.impact}) ${v.nodes.length} node(s): ${v.help}`) }
  console.log(`axe ${app}: ${r.violations.length} violation(s), ${r.passes.length} rules passed`)
  await page.close()
}
await browser.close(); srv.close()
process.exit(bad ? 1 : 0)
