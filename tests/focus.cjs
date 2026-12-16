// Run with Node.js and the Playwright library. No HTTP server is required.
const assert = require('node:assert/strict')
const { join } = require('node:path')
const { pathToFileURL } = require('node:url')
const { chromium } = require('playwright')

async function main () {
  const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined, args: ['--mute-audio'] })
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
    const errors = []
    const network = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('request', r => { if (/^https?:/.test(r.url())) network.push(r.url()) })
    const press = key => page.keyboard.press(key)
    const text = id => page.locator('#' + id).textContent()
    const jump = async seconds => {
      await page.clock.fastForward(seconds * 1000)
      await page.clock.runFor(50)
    }

    await page.clock.install({ time: new Date('2026-03-20T11:59:50Z') })
    await page.goto(pathToFileURL(join(__dirname, '../docs/index.html')).href)
    await page.clock.pauseAt(new Date('2026-03-20T12:00:00Z'))
    await press('Space')
    for (const [key, minutes] of [['2', '25'], ['3', '45'], ['1', '15']]) {
      await press(key)
      assert.equal(await text('focusDigits'), minutes + ':00')
    }
    await press('Space')
    await jump(5)
    await press('Space')
    const paused = await text('focusDigits')
    assert.match(paused, /^14:5[45]$/)
    await jump(1000)
    assert.equal(await text('focusDigits'), paused)
    assert.equal(await text('focusDoneCount'), '00')

    await press('Space')
    await press('m')
    await jump(900)
    await press('m')
    assert.equal(await text('focusDigits'), '00:00')
    assert.equal(await text('focusStartPauseLabel'), 'RESTART')
    await jump(1200)
    assert.equal(await text('focusDoneCount'), '01')
    await press('Space')
    await jump(2)
    assert.match(await text('focusDigits'), /^14:/)
    await press('r')
    assert.equal(await text('focusDigits'), '15:00')
    assert.equal(await text('focusDoneCount'), '01')
    assert.deepEqual(errors, [])
    assert.deepEqual(network, [])
  } finally {
    // Some Windows driver builds keep a pipe open after Chromium has exited.
    await Promise.race([
      browser.close(),
      new Promise(resolve => setTimeout(resolve, 6000))
    ])
    if (browser.isConnected()) console.warn('Browser driver took longer than 6s to disconnect.')
  }
}

main().then(() => {
  console.log('PASS · presets, pause, mode switch, expiry, restart, reset, offline')
  process.exit(0)
}, error => {
  console.error(error)
  process.exit(1)
})
