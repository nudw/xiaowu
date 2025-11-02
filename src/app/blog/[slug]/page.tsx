import { MDXRemote } from "next-mdx-remote/rsc";

// Mock post data
const getPost = async (slug: string) => {
  const mdxSource = `---
title: My First Blog Post
date: '2023-01-01'
---

This is my first blog post. I'm so excited to share my thoughts with you!
`;
  return {
    source: mdxSource,
    frontmatter: {
      title: "My First Blog Post",
      date: "2023-01-01",
    },
  };
};

export default async function PostPage({
  params,
}: {
  params: { slug: string };
}) {
  const { source, frontmatter } = await getPost(params.slug);
  return (
    <article className="prose lg:prose-xl dark:prose-invert">
      <h1>{frontmatter.title}</h1>
      <p className="text-sm text-gray-500">{frontmatter.date}</p>
      <MDXRemote source={source} />
    </article>
  );
}