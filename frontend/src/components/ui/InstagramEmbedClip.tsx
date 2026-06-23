import { useInstagramEmbedClip, INSTAGRAM_UI_CLIP_PX } from './useInstagramEmbedClip'

interface InstagramEmbedClipProps {
  url: string
  title: string
  bottomClip?: number
  className?: string
  interactive?: boolean
}

/** Instagram blockquote embed clipped with ResizeObserver after embed.js renders. */
export function InstagramEmbedClip({
  url,
  title,
  bottomClip = INSTAGRAM_UI_CLIP_PX,
  className = '',
  interactive = false,
}: InstagramEmbedClipProps) {
  const wrapperRef = useInstagramEmbedClip(url, bottomClip)
  const permalink = `${url.replace(/\/$/, '')}/`

  return (
    <div
      ref={wrapperRef}
      className={`ig-embed-clip${interactive ? ' ig-embed-clip--interactive' : ''} ${className}`.trim()}
    >
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={permalink}
        data-instgrm-version="14"
        style={{
          background: 'transparent',
          border: 0,
          margin: 0,
          maxWidth: '100%',
          minWidth: 0,
          padding: 0,
          width: '100%',
        }}
      >
        <a href={permalink} target="_blank" rel="noopener noreferrer">
          {title}
        </a>
      </blockquote>
    </div>
  )
}
