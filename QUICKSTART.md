# Quick Start Guide

This guide will help you get up and running with the styling system in just a few minutes.

## Installation & Setup

The project is already configured with:
- ✅ Tailwind CSS v3
- ✅ shadcn/ui components
- ✅ next-themes for dark mode
- ✅ Custom color system
- ✅ Responsive layout components

## Running the Project

### Development Mode
```bash
npm run dev
```
Visit `http://localhost:3000`

### Production Build
```bash
npm run build
npm start
```

## Testing the Styling System

### 1. View the Home Page
- Open `http://localhost:3000`
- You should see a beautiful landing page with:
  - Hero section with gradient text
  - Feature cards
  - Call-to-action section

### 2. Test Dark Mode
- Click the sun/moon icon in the header
- Watch the theme cycle through: light → dark → system
- All components should adapt seamlessly

### 3. Test Responsiveness
- Resize your browser window
- On mobile (< 768px):
  - Desktop navigation hides
  - Mobile hamburger menu appears
  - Grid layouts stack vertically
- On desktop:
  - Full navigation menu visible
  - Multi-column layouts
  - Optimal spacing

### 4. View Component Showcase
- Navigate to `http://localhost:3000/demo`
- See all available components and styles:
  - Button variants and sizes
  - Card components
  - Typography styles
  - Color palette
  - Animations
  - Responsive grids

## Using Components in Your Pages

### Basic Example

```tsx
// app/my-page/page.tsx
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function MyPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold">My Page</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Welcome</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Start building your content here!</p>
          <Button className="mt-4">Get Started</Button>
        </CardContent>
      </Card>
    </div>
  );
}
```

## Customizing the Theme

### Change Brand Colors

Edit `src/app/globals.css`:

```css
:root {
  /* Change primary brand color (HSL format) */
  --primary: 220 90% 56%;  /* Blue */
  --primary-foreground: 0 0% 100%;
  
  /* Change accent color */
  --accent: 340 75% 55%;  /* Pink */
}
```

### Available Color Variables

- `--background` / `--foreground` - Base colors
- `--primary` / `--primary-foreground` - Primary actions
- `--secondary` / `--secondary-foreground` - Secondary actions
- `--accent` / `--accent-foreground` - Accent elements
- `--muted` / `--muted-foreground` - Subtle elements
- `--destructive` / `--destructive-foreground` - Errors/warnings
- `--border` - Border colors
- `--input` - Input field borders
- `--ring` - Focus ring colors

## Adding New Pages

### 1. Create the Page File

```bash
# App Router structure
src/app/about/page.tsx
```

```tsx
export default function AboutPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">About Us</h1>
      <p>Your content here...</p>
    </div>
  );
}
```

### 2. Add to Navigation

Edit `src/components/header.tsx`:

```tsx
const navigationItems = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },  // Add your page
  { href: "/contact", label: "Contact" },
];
```

## Common Patterns

### Hero Section
```tsx
<section className="py-20 text-center">
  <h1 className="text-5xl font-bold mb-6">
    Your Amazing Headline
  </h1>
  <p className="text-xl text-muted-foreground mb-8">
    Supporting text goes here
  </p>
  <Button size="lg">Call to Action</Button>
</section>
```

### Grid of Cards
```tsx
<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
  {items.map((item) => (
    <Card key={item.id}>
      <CardHeader>
        <CardTitle>{item.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p>{item.description}</p>
      </CardContent>
    </Card>
  ))}
</div>
```

### Content Container
```tsx
<div className="container max-w-4xl py-10">
  {/* Your content */}
</div>
```

## Utility Classes

### Spacing
- `p-4` - Padding (1rem)
- `px-6` - Horizontal padding
- `py-8` - Vertical padding
- `space-y-4` - Vertical spacing between children
- `gap-4` - Grid/flex gap

### Typography
- `text-sm` / `text-base` / `text-lg` / `text-xl`
- `font-normal` / `font-medium` / `font-semibold` / `font-bold`
- `text-center` / `text-left` / `text-right`
- `leading-normal` / `leading-tight` / `leading-loose`

### Colors
- `bg-primary` - Background color
- `text-foreground` - Text color
- `border-border` - Border color
- `hover:bg-accent` - Hover states

### Layout
- `flex` / `grid` - Display types
- `items-center` / `justify-center` - Alignment
- `grid-cols-1` / `grid-cols-2` / `grid-cols-3` - Grid columns
- `md:flex-row` - Responsive utilities

## Pro Tips

1. **Use Container**: Wrap content in `<div className="container">` for consistent width
2. **Space-y for Stacks**: Use `space-y-{size}` for vertical rhythm
3. **Dark Mode**: Test all pages in both light and dark modes
4. **Mobile First**: Design for mobile, then add desktop utilities with `md:` prefix
5. **Component Reuse**: Extract repeated patterns into components

## Getting Help

- **Component Docs**: See `COMPONENT_LIBRARY.md` for detailed component usage
- **Tailwind Docs**: https://tailwindcss.com/docs
- **shadcn/ui**: https://ui.shadcn.com for more component ideas
- **Next.js Docs**: https://nextjs.org/docs

## Next Steps

1. ✅ Run `npm run dev` and explore the demo page
2. ✅ Customize colors in `globals.css`
3. ✅ Create your first page
4. ✅ Add it to the navigation
5. ✅ Build something amazing!

---

**Ready to build? Let's go! 🚀**
