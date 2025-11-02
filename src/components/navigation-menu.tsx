import Link from "next/link";

interface NavigationMenuProps {
  items: Array<{ href: string; label: string; description?: string }>;
}

export function NavigationMenu({ items }: NavigationMenuProps) {
  return (
    <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-foreground/80 transition-colors hover:text-foreground"
        >
          <span className="block text-sm font-semibold">{item.label}</span>
          {item.description ? (
            <span className="block text-xs text-muted-foreground">
              {item.description}
            </span>
          ) : null}
        </Link>
      ))}
    </nav>
  );
}
