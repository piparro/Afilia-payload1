import type { Block } from 'payload'

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  interfaceName: 'MediaBlock',
  fields: [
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
      name: 'stars',
      type: 'checkbox',
      label: 'include star decorations',
      defaultValue: 'false',
      admin: {
        condition: (_, siblingData) =>
          siblingData?.enableGutter != false,
      },
    },

    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'aspectRatio',
      type: 'select',
      label: 'Aspect ratio',
      defaultValue: 'native',
      options: [
        { label: 'Native (original)', value: 'native' },
        { label: '1:1 (Square)', value: '1/1' },
        { label: '4:3', value: '4/3' },
        { label: '3:2', value: '3/2' },
        { label: '16:9', value: '16/9' },
        { label: '21:9 (Ultrawide)', value: '21/9' },
        { label: '3:4 (Portrait)', value: '3/4' },
        { label: '2:3 (Portrait)', value: '2/3' },
        { label: '9:16 (Vertical)', value: '9/16' },
      ],
    },
    {
      name: 'objectFit',
      type: 'select',
      label: 'Object fit',
      defaultValue: 'cover',
      options: [
        { label: 'Cover (crop to fill)', value: 'cover' },
        { label: 'Contain (letterbox)', value: 'contain' },
        { label: 'Fill (stretch)', value: 'fill' },
        { label: 'None', value: 'none' },
        { label: 'Scale down', value: 'scale-down' },
      ],
      admin: {
        condition: (_, siblingData) =>
          siblingData?.aspectRatio !== 'native',
        description:
          'How the media fills the chosen aspect ratio.',
      },
    },
  ],
}
