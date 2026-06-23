import type { VideoItem } from '../../data/staticContent'

export function playGalleryVideo(
  video: VideoItem,
  setActive: (video: VideoItem) => void,
  setPlaying: (video: VideoItem | null) => void
) {
  setActive(video)
  setPlaying(video)
}
