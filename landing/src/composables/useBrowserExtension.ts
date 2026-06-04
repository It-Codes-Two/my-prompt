const CHROME_URL = 'https://chromewebstore.google.com'
const FIREFOX_URL = 'https://addons.mozilla.org/firefox/addon/myprompt' // placeholder — update slug after AMO publish

export function useBrowserExtension() {
  const isFirefox = typeof navigator !== 'undefined' && /Firefox/.test(navigator.userAgent)
  return {
    extensionUrl: isFirefox ? FIREFOX_URL : CHROME_URL,
    browserName: isFirefox ? 'Firefox' : 'Chrome',
    isFirefox,
  }
}
