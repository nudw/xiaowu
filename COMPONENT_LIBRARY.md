# Component Library Documentation

This document provides guidance on how to use and extend the component library built with Tailwind CSS and shadcn/ui.

## Overview

The project uses:
- **Tailwind CSS v3** for utility-first styling
- **shadcn/ui** design patterns for reusable components
- **next-themes** for dark/light mode support
- **class-variance-authority** for component variants
- **tailwind-merge & clsx** for className composition

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with theme provider
│   ├── globals.css        # Global styles and CSS variables
│   └── page.tsx           # Home page
├── components/
│   ├── ui/                # Base UI primitives
│   │   ├── button.tsx     # Button component with variants
│   │   └── card.tsx       # Card components
│   ├── providers/
│   │   └── theme-provider.tsx  # Theme context provider
│   ├── header.tsx         # Site header
│   ├── footer.tsx         # Site footer
│   ├── navigation-menu.tsx     # Desktop navigation
│   ├── mobile-nav.tsx     # Mobile navigation drawer
│   └── theme-toggle.tsx   # Theme switcher button
└── lib/
    └── utils.ts           # Utility functions (cn helper)
```

## Core Components

### Button

A versatile button component with multiple variants and sizes.

**Usage:**
```tsx
import { Button } from "@/components/ui/button";

// Variants: default, destructive, outline, secondary, ghost, link
<Button variant="default">Click me</Button>
<Button variant="outline" size="lg">Large Button</Button>
<Button variant="ghost" size="icon">Icon</Button>
```

**Props:**
- `variant`: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
- `size`: "default" | "sm" | "lg" | "icon"
- `asChild`: boolean (uses Slot for custom elements)

### Card

A container component for grouping related content.

**Usage:**
```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content goes here</CardContent>
  <CardFooter>Footer actions</CardFooter>
</Card>
```

### Theme Toggle

A button that cycles through light, dark, and system themes.

**Usage:**
```tsx
import { ThemeToggle } from "@/components/theme-toggle";

<ThemeToggle className="ml-auto" />
```

### Header & Footer

Pre-built layout components with responsive navigation.

**Usage:**
```tsx
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

// Already included in root layout
```

## Theming

### Color System

Colors are defined as CSS variables in `globals.css` using HSL values:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  --primary: 240 5.9% 10%;
  /* ... more colors */
}

.dark {
  --background: 240 10% 3.9%;
  --foreground: 0 0% 98%;
  --primary: 0 0% 98%;
  /* ... more colors */
}
```

### Customizing Colors

To customize the color palette, edit the CSS variables in `src/app/globals.css`:

1. Choose HSL values for your colors
2. Update both `:root` (light mode) and `.dark` (dark mode)
3. Colors automatically work with Tailwind utilities: `bg-primary`, `text-foreground`, etc.

### Typography

Custom fonts are configured in `tailwind.config.ts`:

```ts
fontFamily: {
  sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
  mono: ["var(--font-mono)", ...defaultTheme.fontFamily.mono],
  display: ["var(--font-display)", ...defaultTheme.fontFamily.sans],
}
```

Use in components:
```tsx
<h1 className="font-display">Display Heading</h1>
<p className="font-sans">Body text</p>
<code className="font-mono">Code snippet</code>
```

## Creating New Components

### Step 1: Create the Component File

```tsx
// src/components/ui/badge.tsx
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        outline: "border border-input",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
```

### Step 2: Export from Index (Optional)

Create `src/components/ui/index.ts` for barrel exports:

```ts
export * from "./button";
export * from "./card";
export * from "./badge";
```

### Step 3: Use in Your App

```tsx
import { Badge } from "@/components/ui/badge";

<Badge variant="secondary">New</Badge>
```

## Adding shadcn/ui Components

This project is compatible with shadcn/ui components. To add more components:

1. **Manual Installation**: Copy component code from [ui.shadcn.com](https://ui.shadcn.com)
2. **Install dependencies** if needed (e.g., `@radix-ui/react-*`)
3. **Place in** `src/components/ui/`
4. **Customize** variants and styles as needed

### Example: Adding the Alert Component

```tsx
// src/components/ui/alert.tsx
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative w-full rounded-lg border p-4",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        destructive: "border-destructive/50 text-destructive dark:border-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div
    ref={ref}
    role="alert"
    className={cn(alertVariants({ variant }), className)}
    {...props}
  />
));
Alert.displayName = "Alert";

export { Alert, alertVariants };
```

## Utility Functions

### cn() - Class Name Merger

The `cn` utility merges Tailwind classes intelligently:

```tsx
import { cn } from "@/lib/utils";

// Later classes override earlier ones
cn("bg-red-500", "bg-blue-500") // "bg-blue-500"

// Conditionally apply classes
cn("base-class", isActive && "active-class")

// Merge with component variants
<Button className={cn("custom-class", className)} />
```

## Animations

Pre-configured animations in `tailwind.config.ts`:

```tsx
<div className="animate-fade-in">Fades in</div>
<div className="animate-slide-up">Slides up</div>
<div className="animate-pulse-slow">Slow pulse</div>
```

### Custom Animations

Add to `tailwind.config.ts`:

```ts
keyframes: {
  "bounce-in": {
    "0%": { transform: "scale(0.3)", opacity: "0" },
    "50%": { transform: "scale(1.05)" },
    "100%": { transform: "scale(1)", opacity: "1" },
  },
},
animation: {
  "bounce-in": "bounce-in 0.6s ease-out",
}
```

## Responsive Design

Use Tailwind's responsive prefixes:

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* 1 col mobile, 2 tablet, 3 desktop */}
</div>

<div className="text-sm md:text-base lg:text-lg">
  {/* Responsive text sizing */}
</div>
```

Breakpoints (from `tailwind.config.ts`):
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1400px (custom container max-width)

## Typography Plugin

The `@tailwindcss/typography` plugin provides prose styling:

```tsx
<article className="prose dark:prose-invert">
  {/* Markdown or rich content */}
  <h1>Heading</h1>
  <p>Paragraph with automatic styling</p>
</article>
```

Customization in `tailwind.config.ts`:

```ts
typography: {
  DEFAULT: {
    css: {
      maxWidth: "65ch",
      color: "hsl(var(--foreground))",
      a: {
        color: "hsl(var(--primary))",
        fontWeight: "500",
      },
      // ... more customization
    },
  },
}
```

## Best Practices

1. **Use CSS Variables**: Leverage theme tokens for colors
   ```tsx
   // ✅ Good
   <div className="bg-primary text-primary-foreground" />
   
   // ❌ Avoid
   <div className="bg-blue-500 text-white" />
   ```

2. **Component Composition**: Build complex UIs from simple primitives
   ```tsx
   const AlertDialog = () => (
     <Card>
       <CardHeader>
         <CardTitle>Alert</CardTitle>
       </CardHeader>
       <CardContent>
         <p>This uses existing Card components</p>
       </CardContent>
     </Card>
   );
   ```

3. **Type Safety**: Always type component props
   ```tsx
   interface MyComponentProps {
     title: string;
     children: React.ReactNode;
   }
   
   export function MyComponent({ title, children }: MyComponentProps) {
     return <div>{title}{children}</div>;
   }
   ```

4. **Accessibility**: Include ARIA labels and semantic HTML
   ```tsx
   <button aria-label="Close menu" onClick={close}>
     <X className="h-4 w-4" />
   </button>
   ```

## Testing Components

To test the styling system:

1. **Run dev server**: `npm run dev`
2. **Visit** `http://localhost:3000`
3. **Toggle theme** using the moon/sun icon in header
4. **Test responsive** by resizing browser window
5. **Check mobile nav** by clicking hamburger menu on mobile

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [next-themes](https://github.com/pacocoursey/next-themes)
- [Radix UI](https://www.radix-ui.com) - Accessible component primitives
- [Lucide Icons](https://lucide.dev) - Icon library

## Troubleshooting

### Styles not applying
- Ensure file is in Tailwind `content` paths (`tailwind.config.ts`)
- Check for CSS variable typos (should match `globals.css`)
- Clear `.next` cache: `rm -rf .next && npm run dev`

### Dark mode not working
- Verify `ThemeProvider` wraps app in `layout.tsx`
- Check `suppressHydrationWarning` on `<html>` tag
- Ensure dark mode classes use `.dark` prefix

### TypeScript errors
- Run `npm run build` to catch type errors
- Ensure all component props are typed
- Check `tsconfig.json` paths are correct

---

**Happy building! 🎨**
