import PostCard from "@/components/PostCard";

export default function BlogIndex() {
  // Mock data for posts
  const posts = [
    {
      title: "My First Blog Post",
      date: "2023-01-01",
      description: "This is the description for my first blog post.",
      slug: "my-first-blog-post",
    },
    {
      title: "My Second Blog Post",
      date: "2023-01-02",
      description: "This is the description for my second blog post.",
      slug: "my-second-blog-post",
    },
    {
      title: "My Third Blog Post",
      date: "2023-01-03",
      description: "This is the description for my third blog post.",
      slug: "my-third-blog-post",
    },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold">Blog</h1>
      {posts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} {...post} />
          ))}
        </div>
      ) : (
        <p>No posts yet. Check back soon!</p>
      )}
    </div>
  );
}