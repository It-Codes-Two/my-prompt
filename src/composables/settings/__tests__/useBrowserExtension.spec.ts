import { describe, it, expect, vi, afterEach } from 'vitest'
import { useBrowserExtension } from '../useBrowserExtension'

function mockUserAgent(ua: string) {
  vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(ua)
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('useBrowserExtension', () => {
  it('restituisce il link Firefox quando il browser è Firefox', () => {
    mockUserAgent('Mozilla/5.0 (X11; Linux x86_64; rv:126.0) Gecko/20100101 Firefox/126.0')
    const { extensionUrl, browserName, isFirefox } = useBrowserExtension()
    expect(isFirefox).toBe(true)
    expect(browserName).toBe('Firefox')
    expect(extensionUrl).toContain('addons.mozilla.org')
  })

  it('restituisce il link Chrome per gli altri browser', () => {
    mockUserAgent('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36')
    const { extensionUrl, browserName, isFirefox } = useBrowserExtension()
    expect(isFirefox).toBe(false)
    expect(browserName).toBe('Chrome')
    expect(extensionUrl).toContain('chromewebstore.google.com')
  })
})
