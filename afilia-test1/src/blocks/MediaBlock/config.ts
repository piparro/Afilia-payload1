import type { Block } from 'payload'

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  interfaceName: 'MediaBlock',
  fields: [
    {
      name: 'stars',
      type: 'checkbox',
      label: 'include star decorations',
      defaultValue: 'false',
    },
    {
      name: 'enableGutter',
      type: 'checkbox',
      label: 'include gutter',
      defaultValue: 'true',
      admin: {
        description:
          'Disabling the gutter option will disable all other styling options. When Disabled, it makes the media take up all the usable space of its parent container.',
      },
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
  ],
}
