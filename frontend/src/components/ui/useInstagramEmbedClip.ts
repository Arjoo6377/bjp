import { useEffect, useRef } from 'react'
import { applyBottomClip, EMBED_UI_CLIP_PX } from './embedClipUtils'
import { ensureInstagramEmbedScript } from './instagramEmbedScript'

export const INSTAGRAM_UI_CLIP_PX = EMBED_UI_CLIP_PX

function applyInstagramBottomClip(
  wrapper: HTMLDivElement,
  iframe: HTMLIFrameElement,
  bottomClip: number
) {
  applyBottomClip(wrapper, iframe, bottomClip)
}

export function useInstagramEmbedClip(url: string, bottomClip = INSTAGRAM_UI_CLIP_PX) {
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return

    let disposed = false
    let resizeObserver: ResizeObserver | undefined
    let mutationObserver: MutationObserver | undefined
    let trackedIframe: HTMLIFrameElement | null = null
    const timeouts: number[] = []

    const attach = (iframe: HTMLIFrameElement) => {
      if (trackedIframe === iframe) return
      trackedIframe = iframe
      resizeObserver?.disconnect()

      const update = () => {
        if (!disposed) applyInstagramBottomClip(wrapper, iframe, bottomClip)
      }

      update()
      resizeObserver = new ResizeObserver(update)
      resizeObserver.observe(iframe)
      iframe.addEventListener('load', update)

      return update
    }

    let loadHandler: (() => void) | undefined

    const scan = () => {
      const iframe = wrapper.querySelector('iframe')
      if (iframe) loadHandler = attach(iframe)
    }

    mutationObserver = new MutationObserver(scan)
    mutationObserver.observe(wrapper, { childList: true, subtree: true, attributes: true, attributeFilter: ['height', 'style'] })

    void ensureInstagramEmbedScript().then(() => {
      if (disposed) return
      scan()
      timeouts.push(window.setTimeout(scan, 250))
      timeouts.push(window.setTimeout(scan, 750))
      timeouts.push(window.setTimeout(scan, 1500))
    })

    return () => {
      disposed = true
      resizeObserver?.disconnect()
      mutationObserver?.disconnect()
      timeouts.forEach((id) => window.clearTimeout(id))
      if (trackedIframe && loadHandler) {
        trackedIframe.removeEventListener('load', loadHandler)
      }
    }
  }, [url, bottomClip])

  return wrapperRef
}
