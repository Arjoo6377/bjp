import { useEffect } from 'react'
import type { VideoPlatform } from '../../data/staticContent'
import { Icon } from './Icon'
import { VideoEmbedClip } from './VideoEmbedClip'

interface ReelPlayerModalProps {
  title: string
  onClose: () => void
  variant?: 'reel' | 'youtube'
  platform?: VideoPlatform
  /** Instagram / Facebook page URL (reel variant) */
  sourceUrl?: string
  /** Facebook embed href from Facebook → Embed dialog */
  embedHref?: string
  /** YouTube or legacy iframe URL */
  embedUrl?: string
}

export function getReelEmbedUrl(url: string) {
  const base = `${url.replace(/\/$/, '')}/embed`
  return `${base}${base.includes('?') ? '&' : '?'}autoplay=1`
}

export function getYouTubeVideoId(url: string) {
  return url.match(/(?:youtu\.be\/|v=)([\w-]+)/)?.[1]
}

export function getYouTubeEmbedUrl(url: string) {
  const id = getYouTubeVideoId(url)
  if (!id) return url
  return `https://www.youtube.com/embed/${id}?autoplay=1`
}

export function ReelPlayerModal({
  sourceUrl,
  embedHref,
  embedUrl,
  title,
  onClose,
  variant = 'reel',
  platform = 'instagram',
}: ReelPlayerModalProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Video player"
    >
      <div
        className={`relative w-full ${
          variant === 'youtube'
            ? 'max-w-[min(100%,900px)]'
            : platform === 'facebook'
              ? 'max-w-[min(100%,560px)]'
              : 'max-w-[min(100%,300px)]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-10 sm:-top-12 right-0 z-20 p-2 text-white hover:text-orange-200"
          aria-label="Close video"
        >
          <Icon name="x" size={28} />
        </button>
        <div
          className={
            variant === 'youtube'
              ? 'youtube-modal-shell'
              : platform === 'facebook'
                ? 'facebook-modal-shell'
                : 'reel-modal-shell'
          }
        >
          {variant === 'reel' && sourceUrl ? (
            <VideoEmbedClip
              platform={platform}
              sourceUrl={sourceUrl}
              embedHref={embedHref}
              title={title}
              interactive
              embedWidth={platform === 'facebook' ? 560 : 300}
            />
          ) : (
            <iframe
              src={embedUrl}
              title={title}
              className={variant === 'youtube' ? 'youtube-modal-iframe' : 'reel-modal-iframe'}
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </div>
  )
}
