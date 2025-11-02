import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function TagsPage() {
  const tags = ["nextjs", "react", "tailwindcss"];
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold">Tags</h1>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Link href={`/tags/${tag}`} key={tag}>
            <Badge variant="secondary">{tag}</Badge>
          </Link>
        ))}
      </div>
    </div>
  );
}