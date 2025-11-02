import PostCard from "@/components/PostCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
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
  ];
  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-3xl font-bold mb-6">Latest Posts</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} {...post} />
          ))}
        </div>
      </section>
      <section className="text-center">
        <h2 className="text-3xl font-bold mb-4">
          Want to learn more about me?
        </h2>
        <Button asChild>
          <Link href="/about">
            Visit my About page <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </section>
    </div>
  );
}
