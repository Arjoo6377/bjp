import { useMemo, useState } from 'react'
import { Icon } from '../components/ui/Icon'
import { ReelPlayerModal } from '../components/ui/ReelPlayerModal'
import { VideoEmbedClip } from '../components/ui/VideoEmbedClip'
import { playGalleryVideo } from '../components/ui/videoPlayback'
import { PageHero } from '../components/ui/PageHero'
import { images } from '../data/images'
import { videos, type VideoPlatform } from '../data/staticContent'

const categoryLabels: Record<string, string> = {
  'tv-debate': 'TV Debates',
  interview: 'Interviews',
  'public-speech': 'Public Speeches',
}

const platformLabels: Record<VideoPlatform, string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
}

function firstVideoForPlatform(platform: VideoPlatform) {
  return videos.find((v) => v.platform === platform) ?? videos[0]
}

export function VideosPage() {
  const [platform, setPlatform] = useState<VideoPlatform>('instagram')
  const [activeVideo, setActiveVideo] = useState(() => firstVideoForPlatform('instagram'))
  const [playingVideo, setPlayingVideo] = useState<(typeof videos)[number] | null>(null)

  const filtered = useMemo(
    () => videos.filter((v) => v.platform === platform),
    [platform]
  )

  const activeIndex = filtered.findIndex((video) => video.id === activeVideo?.id)
  const reelDots = filtered.slice(0, 6)

  return (
    <>
      <PageHero
        title="Video Gallery"
        subtitle="Latest debates, interviews, and speeches"
        image={images.videosBanner}
      />

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8 flex flex-wrap gap-2 justify-center">
            {(['instagram', 'facebook'] as const).map((value) => (
              <button
                key={value}
                onClick={() => {
                  setPlatform(value)
                  setActiveVideo(firstVideoForPlatform(value))
                }}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  platform === value ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {platformLabels[value]} Videos
              </button>
            ))}
          </div>

          <div className="rounded-3xl border border-gray-200 bg-gray-50 px-4 py-8 md:px-8 md:py-10 mb-14">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
                {platform === 'instagram' ? (
                  <>
                    Follow <span className="text-orange-600">@rajeevjaitly</span>
                  </>
                ) : (
                  <>
                    Follow <span className="text-orange-600">Rajeev Jaitly</span>
                  </>
                )}
              </h2>
              <p className="text-gray-600 text-lg mt-3">
                {platform === 'instagram'
                  ? 'Latest debates, interviews, and public speeches from Instagram.'
                  : 'Latest debates, interviews, and public speeches from Facebook.'}
              </p>
            </div>

            <div className="overflow-x-auto pb-3">
              <div className="flex gap-4 md:gap-6 min-w-max px-1">
                {filtered.map((video) => (
                  <button
                    type="button"
                    key={video.id}
                    onMouseEnter={() => setActiveVideo(video)}
                    onFocus={() => setActiveVideo(video)}
                    onClick={() => playGalleryVideo(video, setActiveVideo, setPlayingVideo)}
                    className={`group relative w-[200px] h-[260px] shrink-0 rounded-xl overflow-hidden shadow-md transition-all ${
                      activeVideo?.id === video.id
                        ? 'ring-4 ring-orange-500 scale-[1.01]'
                        : 'hover:-translate-y-1 hover:shadow-xl'
                    }`}
                  >
                    <VideoEmbedClip
                      platform={video.platform}
                      sourceUrl={video.sourceUrl}
                      embedHref={video.embedHref}
                      title={video.title}
                      className="absolute inset-0"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                    <div className="absolute left-3 right-3 bottom-3 text-left pointer-events-none">
                      <p className="text-white font-semibold text-sm line-clamp-2">{video.title}</p>
                      <p className="text-orange-100 text-xs mt-1">
                        {categoryLabels[video.category]} · {new Date(video.date).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 mt-6 mb-6">
              {reelDots.map((video, index) => {
                const isActiveDot = video.id === activeVideo?.id || (activeIndex > 5 && index === 5)
                return (
                  <span
                    key={video.id}
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
                      isActiveDot ? 'bg-orange-600' : 'bg-gray-300'
                    }`}
                  />
                )
              })}
            </div>

            {activeVideo && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => playGalleryVideo(activeVideo, setActiveVideo, setPlayingVideo)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-colors"
                >
                  <Icon name="play" size={16} />
                  Watch on {activeVideo.platform === 'facebook' ? 'Facebook' : 'Instagram'}
                </button>
              </div>
            )}
          </div>

        </div>
      </section>

      {playingVideo && (
        <ReelPlayerModal
          sourceUrl={playingVideo.sourceUrl}
          embedHref={playingVideo.embedHref}
          platform={playingVideo.platform}
          title={playingVideo.title}
          onClose={() => setPlayingVideo(null)}
        />
      )}
    </>
  )
}
