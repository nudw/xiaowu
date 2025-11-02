import { defineDocumentType, makeSource } from 'contentlayer/source-files';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrettyCode from 'rehype-pretty-code';
import remarkGfm from 'remark-gfm';
import remarkToc from 'remark-toc';
import readingTime from 'reading-time';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import { toString } from 'mdast-util-to-string';
import Slugger from 'github-slugger';

const slugFromPath = (doc: any) =>
  doc._raw.flattenedPath
    .replace(/^posts\//, '')
    .replace(/^pages\//, '')
    .replace(/^tags\//, '');

const computeToc = (raw: string) => {
  const headings: { depth: number; value: string; id: string }[] = [];
  const slugger = new Slugger();
  const tree: any = unified().use(remarkParse).parse(raw);
  const visit = require('unist-util-visit').visit as any;
  visit(tree, 'heading', (node: any) => {
    const depth = node.depth;
    if (depth < 2 || depth > 4) return;
    const text = toString(node).trim();
    const id = slugger.slug(text);
    headings.push({ depth, value: text, id });
  });
  return headings;
};

export const Post = defineDocumentType(() => ({
  name: 'Post',
  filePathPattern: `posts/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    description: { type: 'string', required: false },
    date: { type: 'date', required: true },
    updated: { type: 'date', required: false },
    tags: { type: 'list', of: { type: 'string' }, required: false },
    draft: { type: 'boolean', default: false, required: false }
  },
  computedFields: {
    slug: {
      type: 'string',
      resolve: (doc) => slugFromPath(doc)
    },
    slugAsParams: {
      type: 'string',
      resolve: (doc) => slugFromPath(doc)
    },
    url: {
      type: 'string',
      resolve: (doc) => `/blog/${slugFromPath(doc)}`
    },
    readingTime: {
      type: 'json',
      resolve: (doc) => readingTime(doc.body.raw)
    },
    toc: {
      type: 'json',
      resolve: (doc) => computeToc(doc.body.raw)
    }
  }
}));

export const Tag = defineDocumentType(() => ({
  name: 'Tag',
  filePathPattern: `tags/**/*.{md,mdx}`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    description: { type: 'string', required: false }
  },
  computedFields: {
    slug: { type: 'string', resolve: (doc) => slugFromPath(doc) }
  }
}));

export const Page = defineDocumentType(() => ({
  name: 'Page',
  filePathPattern: `pages/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    description: { type: 'string', required: false }
  },
  computedFields: {
    slug: {
      type: 'string',
      resolve: (doc) => slugFromPath(doc)
    }
  }
}));

export default makeSource({
  contentDirPath: 'content',
  documentTypes: [Post, Tag, Page],
  mdx: {
    remarkPlugins: [remarkGfm, [remarkToc, { heading: 'contents', tight: true }]],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypeAutolinkHeadings,
        {
          behavior: 'wrap',
          properties: {
            className: ['anchor']
          }
        }
      ],
      [
        rehypePrettyCode,
        {
          theme: {
            dark: 'github-dark',
            light: 'github-light'
          },
          keepBackground: false
        }
      ]
    ]
  }
});
