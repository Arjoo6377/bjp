import type { VideoPlatform } from '../../data/staticContent'
import { FacebookEmbedClip } from './FacebookEmbedClip'
import { InstagramEmbedClip } from './InstagramEmbedClip'

interface VideoEmbedClipProps {
  platform: VideoPlatform
  sourceUrl: string
  title: string
  /** Facebook: paste href from Facebook → Embed dialog (required for share/v links). */
  embedHref?: string
  className?: string
  interactive?: boolean
  embedWidth?: number
}

export function VideoEmbedClip({
  platform,
  sourceUrl,
  title,
  embedHref,
  className = '',
  interactive = false,
  embedWidth,
}: VideoEmbedClipProps) {
  if (platform === 'facebook') {
    const href = embedHref?.trim() ? embedHref : sourceUrl
    return (
      <FacebookEmbedClip
        url={href}
        title={title}
        className={className}
        interactive={interactive}
        width={embedWidth ?? (interactive ? 560 : 200)}
        autoplay
        mute={!interactive}
      />
    )
  }

  return (
    <InstagramEmbedClip
      url={sourceUrl}
      title={title}
      className={className}
      interactive={interactive}
    />
  )
}
