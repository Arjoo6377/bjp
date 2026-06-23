declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void
      }
    }
  }
}

let scriptPromise: Promise<void> | null = null

export function ensureInstagramEmbedScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve()

  const processEmbeds = () => {
    window.instgrm?.Embeds.process()
  }

  if (window.instgrm?.Embeds) {
    processEmbeds()
    return Promise.resolve()
  }

  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise<void>((resolve) => {
    const finish = () => {
      processEmbeds()
      resolve()
    }

    const existing = document.querySelector<HTMLScriptElement>('script[data-instagram-embed]')
    if (existing) {
      if (window.instgrm?.Embeds) finish()
      else existing.addEventListener('load', finish, { once: true })
      return
    }

    const script = document.createElement('script')
    script.src = 'https://www.instagram.com/embed.js'
    script.async = true
    script.dataset.instagramEmbed = 'true'
    script.onload = finish
    document.body.appendChild(script)
  })

  return scriptPromise
}
