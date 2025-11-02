import { defineDocumentType, makeSource } from 'contentlayer/source-files'

const computedFields = {
  slug: {
    type: 'string' as const,
    resolve: (doc: any) => `/${doc._raw.flattenedPath}`,
  },
  slugAsParams: {
    type: 'string' as const,
    resolve: (doc: any) => doc._raw.flattenedPath.split('/').join('/'),
  },
}

export const Page = defineDocumentType(() => ({
  name: 'Page',
  filePathPattern: `pages/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: {
      type: 'string' as const,
      required: true,
    },
    description: {
      type: 'string' as const,
    },
  },
  computedFields,
}))

export default makeSource({
  contentDirPath: './content',
  documentTypes: [Page],
})