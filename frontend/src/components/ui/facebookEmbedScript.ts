declare global {
  interface Window {
    FB?: {
      XFBML: {
        parse: (node?: HTMLElement) => void
      }
    }
    fbAsyncInit?: () => void
  }
}

let sdkPromise: Promise<void> | null = null

function ensureFbRoot() {
  if (!document.getElementById('fb-root')) {
    const root = document.createElement('div')
    root.id = 'fb-root'
    document.body.prepend(root)
  }
}

export function ensureFacebookSdk(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve()

  if (window.FB?.XFBML) {
    return Promise.resolve()
  }

  if (sdkPromise) return sdkPromise

  sdkPromise = new Promise<void>((resolve) => {
    ensureFbRoot()

    const finish = () => resolve()

    window.fbAsyncInit = () => {
      finish()
    }

    const existing = document.getElementById('facebook-jssdk')
    if (existing) {
      if (window.FB?.XFBML) finish()
      else existing.addEventListener('load', finish, { once: true })
      return
    }

    const script = document.createElement('script')
    script.id = 'facebook-jssdk'
    script.async = true
    script.defer = true
    script.crossOrigin = 'anonymous'
    script.src = 'https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v21.0'
    script.onload = finish
    document.body.appendChild(script)
  })

  return sdkPromise
}

export function parseFacebookEmbed(node?: HTMLElement) {
  window.FB?.XFBML.parse(node)
}
