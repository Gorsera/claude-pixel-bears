import type { ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Rose and honey by day, plum and amber by night.
const { theme, problems } = makeColors({
  label: 'Pixel bears',
  light: {
    gray: {
      anchors: {
        'surface-0': '#fae3e6', 'surface-1': '#fcecee', 'surface-2': '#fff5f5', 'surface-3': '#fff5f5',
        'text-primary': '#3a211a', 'text-secondary': '#5a3a30', 'text-muted': '#735046',
      },
    },
    roles: { accent: '#9a4a16', danger: '#b3303a', success: '#3a6f3a', warning: '#8a5a00', pro: '#8a3f78' },
    git: { added: '#3a6f3a', removed: '#b3303a', modified: '#8a5a00', merged: '#8a3f78', closed: '#b3303a', conflicting: '#8a5a00', draft: '#735046' },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#21182a', 'surface-1': '#2a1f35', 'surface-2': '#32263e', 'surface-3': '#372a44',
        'text-primary': '#f6e9f0', 'text-secondary': '#d9c6d4', 'text-muted': '#b6a2b4',
      },
    },
    roles: { accent: '#f0a85c', danger: '#f08a84', success: '#8cc98a', warning: '#e8bb55', pro: '#d79ad2' },
    git: { added: '#8cc98a', removed: '#f08a84', modified: '#e8bb55', merged: '#d79ad2', closed: '#f08a84', conflicting: '#e8bb55', draft: '#b6a2b4' },
  },
})

export const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'pixel-bears', glass: { blur: 14, opacity: 0.72 } },
}

export { problems }
