/** Normalize Facebook share / watch URLs for embed plugins. */

export function normalizeFacebookVideoUrl(url: string) {

  return `${url.replace(/\/$/, '')}/`

}



/** FB reel plugin uses a landscape frame (video left, likes/comments right). */

export function getFacebookEmbedHeight(width: number) {

  return Math.round((width * 9) / 16)

}



export function getFacebookEmbedUrl(

  url: string,

  options?: { width?: number; autoplay?: boolean; mute?: boolean }

) {

  const width = options?.width ?? 267

  const height = getFacebookEmbedHeight(width)

  const href = normalizeFacebookVideoUrl(url)

  const params = new URLSearchParams()

  params.set('href', href)

  params.set('show_text', 'false')

  params.set('width', String(width))

  params.set('height', String(height))

  if (options?.autoplay) params.set('autoplay', 'true')

  if (options?.mute) params.set('mute', 'true')

  return `https://www.facebook.com/plugins/video.php?${params.toString()}`

}

