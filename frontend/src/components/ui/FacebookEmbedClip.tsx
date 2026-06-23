import { getFacebookEmbedHeight, getFacebookEmbedUrl } from './facebookEmbed'



interface FacebookEmbedClipProps {

  url: string

  title: string

  width?: number

  autoplay?: boolean

  mute?: boolean

  className?: string

  interactive?: boolean

}



/** Facebook video iframe — full embed, no cropping. */

export function FacebookEmbedClip({

  url,

  title,

  width = 267,

  autoplay = true,

  mute = true,

  className = '',

  interactive = false,

}: FacebookEmbedClipProps) {

  const embedSrc = getFacebookEmbedUrl(url, { width, autoplay, mute })

  const height = getFacebookEmbedHeight(width)



  return (

    <div

      className={`fb-embed-clip${interactive ? ' fb-embed-clip--interactive' : ''} ${className}`.trim()}

    >

      <iframe

        src={embedSrc}

        title={title}

        width={width}

        height={height}

        style={{ border: 'none', overflow: 'hidden' }}

        scrolling="no"

        allowFullScreen

        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"

      />

    </div>

  )

}

