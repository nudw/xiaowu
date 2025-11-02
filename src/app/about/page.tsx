import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-6 max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">About This Project</h1>
        <p className="text-lg text-gray-600 mb-8">
          This is a modern Next.js 15 application demonstrating best practices in web development,
          including TypeScript, Tailwind CSS, and component-based architecture.
        </p>
        <div className="space-y-4 text-left">
          <h2 className="text-2xl font-semibold">Features:</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Next.js 15 with App Router</li>
            <li>TypeScript for type safety</li>
            <li>Tailwind CSS for styling</li>
            <li>ESLint and Prettier for code quality</li>
            <li>Component-based architecture</li>
          </ul>
        </div>
        <div className="pt-6">
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}