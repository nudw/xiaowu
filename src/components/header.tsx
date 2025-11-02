import Link from "next/link";
import { NavigationMenu } from "@/components/navigation-menu";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";

const navigationItems = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold">MyBlog</span>
          </Link>
          <NavigationMenu items={navigationItems} />
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <MobileNav items={navigationItems} />
        </div>
      </div>
    </header>
  );
}
