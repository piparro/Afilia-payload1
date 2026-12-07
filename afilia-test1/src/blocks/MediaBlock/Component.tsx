import type { StaticImageData } from 'next/image'

import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'

import type { MediaBlock as MediaBlockProps } from '@/payload-types'

import { Media } from '../../components/Media'
import { DecorativeStars } from '@/components/DecorativeStars'

type Props = MediaBlockProps & {
  breakout?: boolean
  captionClassName?: string
  className?: string
  enableGutter?: boolean
  imgClassName?: string
  staticImage?: StaticImageData
  disableInnerContainer?: boolean
  stars?: boolean
}

export const MediaBlock: React.FC<Props> = (props) => {
  const {
    captionClassName,
    className,
    enableGutter = true,
    imgClassName,
    media,
    staticImage,
    disableInnerContainer,
    stars = false,
  } = props

  let caption
  if (media && typeof media === 'object')
    caption = media.caption

  const flatImage = enableGutter
    ? 'border border-border rounded-edges-md'
    : ''

  return (
    <div
      className={cn(
        ' relative',
        {
          container: enableGutter,
        },
        className,
      )}
    >
      {(media || staticImage) && (
        <div className="relative">
          <Media
            imgClassName={cn(flatImage, imgClassName)}
            resource={media}
            src={staticImage}
          />
          {stars && enableGutter && <DecorativeStars />}
        </div>
      )}
      {caption && (
        <div
          className={cn(
            'mt-6',
            {
              container: !disableInnerContainer,
            },
            captionClassName,
          )}
        >
          <RichText data={caption} enableGutter={false} />
        </div>
      )}
    </div>
  )
}
