import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'solutions',
  title: 'Solutions',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),

    // defineField({
    //   name: 'icon',
    //   title: 'SVG Icon Markup',
    //   type: 'text',
    //   description: 'Paste the SVG markup here.',
    //   rows: 6,
    // }),

    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: 'body',
      title: 'Body',
      type: 'blockContent',
    }),
  ],
})

/*
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      media: 'mainImage',
    },
    prepare(selection) {
      const {author} = selection
      return {...selection, subtitle: author && `by ${author}`}
    },
  },

  */
