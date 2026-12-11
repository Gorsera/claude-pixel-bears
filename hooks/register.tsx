import type { Register } from 'claude-code'

import { LOOK } from './look'
import { scene } from './scene'

const ALT = 'Pixel-art bears in a clearing: honey and bees by day, asleep by a campfire at night.'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.props.plugin !== $.plugin.name || (e.surface !== 'desktop' && e.surface !== 'mobile')) {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg isInteractive source={scene} alt={ALT} />
  })
}
