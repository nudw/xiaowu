import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface PostCardProps {
  title: string;
  date: string;
  description: string;
  slug: string;
}

export default function PostCard({
  title,
  date,
  description,
  slug,
}: PostCardProps) {
  return (
    <Link href={`/blog/${slug}`}>
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{date}</CardDescription>
        </CardHeader>
        <CardContent>
          <p>{description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}