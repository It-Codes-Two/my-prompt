export const LOGO_SRC = {
  full: { dark: '/logo.png', light: '/logo_dark.png' },
  mark: { dark: '/logo_small.png', light: '/logo_small_dark.png' },
} as const

export type LogoVariant = keyof typeof LOGO_SRC
