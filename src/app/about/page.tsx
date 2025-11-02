import { MDXRemote } from "next-mdx-remote/rsc";

const getPageContent = async () => {
  const mdxSource = `---
title: About Me
---

I'm a passionate developer who loves to build things for the web.
`;
  return {
    source: mdxSource,
    frontmatter: {
      title: "About Me",
    },
  };
};

export default async function AboutPage() {
  const { source, frontmatter } = await getPageContent();
  return (
    <article className="prose lg:prose-xl dark:prose-invert">
      <h1>{frontmatter.title}</h1>
      <MDXRemote source={source} />
    </article>
  );
}