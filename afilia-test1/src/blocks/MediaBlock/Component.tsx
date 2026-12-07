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

const aspectRatioClasses = {
  native: '',
  '1/1': 'aspect-square',
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
  '16/9': 'aspect-video',
  '21/9': 'aspect-[21/9]',
  '3/4': 'aspect-[3/4]',
  '2/3': 'aspect-[2/3]',
  '9/16': 'aspect-[9/16]',
} as const

const objectFitClasses = {
  cover: 'object-cover',
  contain: 'object-contain',
  fill: 'object-fill',
  none: 'object-none',
  'scale-down': 'object-scale-down',
} as const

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
  const aspectRatio = props.aspectRatio ?? 'native'
  const objectFit = props.objectFit ?? 'cover'

  const hasCustomRatio = aspectRatio !== 'native'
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
          <div
            className={cn(
              'relative',
              hasCustomRatio && [
                aspectRatioClasses[aspectRatio],
                'overflow-hidden',
                enableGutter && 'rounded-edges-md',
              ],
            )}
          >
            <Media
              fill={hasCustomRatio}
              imgClassName={cn(
                flatImage,
                hasCustomRatio &&
                  objectFitClasses[objectFit],
                imgClassName,
              )}
              videoClassName={cn(
                hasCustomRatio && [
                  'absolute inset-0 size-full',
                  objectFitClasses[objectFit],
                ],
              )}
              resource={media}
              src={staticImage}
            />
          </div>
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
