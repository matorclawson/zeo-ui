#!/usr/bin/env node
// Desktop and mobile screenshots of the built gallery per product. Args: OUT_DIR. Needs CHROME env var.
import path from 'node:path'
import fs from 'node:fs'
import { chromium } from 'playwright-core'
import { serve } from './serve.mjs'

const out = process.argv[2]
const chrome = process.env.CHROME
if (!out || !chrome) { console.error('usage: CHROME=bin node tools/shots.mjs OUT_DIR'); process.exit(2) }
fs.mkdirSync(out, { recursive: true })
const root = path.resolve(new URL('../dist', import.meta.url).pathname)
const apps = ['zeroemployee', 'openagentinbox', 'openpassword', 'harnessdoctor', 'opendynamics', 'nonlinear']
const { srv, port } = await serve(root)
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] })
for (const app of apps) for (const [tag, w, h] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } })
  await page.goto(`http://127.0.0.1:${port}/?app=${app}`)
  await page.waitForTimeout(500)
  const file = path.join(out, `gallery-${app}-${tag}.png`)
  await page.screenshot({ path: file, fullPage: true })
  console.log(file)
  await page.close()
}
await browser.close(); srv.close()
