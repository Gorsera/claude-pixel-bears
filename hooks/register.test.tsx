import { expect, test } from 'claude-code/testing'

import { problems } from './look'
import { scene } from './scene'

test('the palette can be painted and the scene is within the size limit', () => {
  expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
  expect(scene.length < 55_000).toBe(true)
})

test('a session start sets the look', async ($, on) => {
  const scenes: unknown[] = []

  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', (_, e) => {
    scenes.push(e.backdrop?.scene)
    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(scenes).toEqual(['pixel-bears'])
})

test('the desktop app accepts the scene', async $ => {
  const ui = await $.ui.mount({
    plugin: 'pixel-bears', surface: 'desktop', component: 'Backdrop',
    props: { scene: 'pixel-bears', plugin: 'pixel-bears', glass: { blur: 14, opacity: 0.72 } },
  })

  expect(await ui.find({ type: 'Svg' })).toBeDefined()
  await ui.unmount()
})
