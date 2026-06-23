export const EMBED_UI_CLIP_PX = 140



export function measureIframeHeight(iframe: HTMLIFrameElement) {

  const rect = iframe.getBoundingClientRect().height

  const offset = iframe.offsetHeight

  const attr = Number.parseFloat(iframe.getAttribute('height') ?? '')

  return Math.max(rect, offset, Number.isFinite(attr) ? attr : 0)

}



export function applyBottomClip(

  wrapper: HTMLDivElement,

  iframe: HTMLIFrameElement,

  bottomClip: number

) {

  const iframeHeight = measureIframeHeight(iframe)

  if (iframeHeight <= bottomClip + 80) return



  wrapper.style.height = `${iframeHeight - bottomClip}px`



  const iframeWidth = iframe.offsetWidth

  const wrapperWidth = wrapper.clientWidth

  if (iframeWidth > 0 && wrapperWidth > 0 && iframeWidth > wrapperWidth) {

    const scale = wrapperWidth / iframeWidth

    iframe.style.transform = `scale(${scale})`

    iframe.style.transformOrigin = 'top left'

    wrapper.style.height = `${(iframeHeight - bottomClip) * scale}px`

  } else {

    iframe.style.transform = ''

    iframe.style.transformOrigin = ''

  }

}

