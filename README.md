# Modern Blog Starter

A beautiful, production-ready blog starter built with Next.js 16, Tailwind CSS, and shadcn/ui components. Features full dark mode support, responsive design, and a comprehensive component library.

## ✨ Features

- ⚡ **Next.js 16** - App Router, Server Components, and optimized performance
- 🎨 **Tailwind CSS v3** - Utility-first CSS framework with custom design system
- 🧩 **shadcn/ui** - Beautiful, accessible component primitives
- 🌓 **Dark Mode** - System-aware theme switching with next-themes
- 📱 **Fully Responsive** - Mobile-first design with adaptive navigation
- 🎯 **TypeScript** - Full type safety across the entire codebase
- 📝 **Typography Plugin** - Beautiful prose styling for blog content
- ♿ **Accessible** - ARIA labels, semantic HTML, keyboard navigation
- 🎭 **Custom Animations** - Smooth transitions and micro-interactions
- 🔧 **Easy to Customize** - Extensible component library and theme system

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd project
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── layout.tsx            # Root layout with providers
│   │   ├── page.tsx              # Home page
│   │   └── globals.css           # Global styles & theme variables
│   ├── components/
│   │   ├── ui/                   # Base UI primitives
│   │   │   ├── button.tsx        # Button component
│   │   │   └── card.tsx          # Card components
│   │   ├── providers/
│   │   │   └── theme-provider.tsx # Theme context
│   │   ├── header.tsx            # Site header
│   │   ├── footer.tsx            # Site footer
│   │   ├── navigation-menu.tsx   # Desktop navigation
│   │   ├── mobile-nav.tsx        # Mobile drawer
│   │   └── theme-toggle.tsx      # Theme switcher
│   └── lib/
│       └── utils.ts              # Utility functions (cn helper)
├── tailwind.config.ts            # Tailwind configuration
├── postcss.config.mjs            # PostCSS configuration
├── tsconfig.json                 # TypeScript configuration
└── COMPONENT_LIBRARY.md          # Component documentation
```

## 🎨 Styling System

### Tailwind Configuration

The project uses a custom Tailwind configuration with:
- **Custom color palette** based on HSL CSS variables
- **Responsive containers** with centered layout
- **Custom typography** with display, sans, and mono font families
- **Animation presets** for fade-in, slide-up, and more
- **Typography plugin** for blog content styling

### Theme System

Colors are defined as CSS variables in `src/app/globals.css`:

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
  /* ... dark mode colors */
}
```

This allows seamless theme switching and easy customization.

## 🧩 Components

### Base UI Components

- **Button** - Multiple variants (default, outline, ghost, etc.) and sizes
- **Card** - Container with header, content, and footer sections
- **ThemeToggle** - Cycles between light, dark, and system themes

### Layout Components

- **Header** - Responsive header with navigation and theme toggle
- **Footer** - Site footer with links and copyright
- **NavigationMenu** - Desktop navigation bar
- **MobileNav** - Mobile drawer navigation

### Using Components

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export default function Page() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome</CardTitle>
      </CardHeader>
      <Button>Click me</Button>
    </Card>
  );
}
```

## 🎯 Customization

### Changing Colors

Edit the CSS variables in `src/app/globals.css`:

```css
:root {
  --primary: 220 90% 56%;  /* Change to your brand color */
  --accent: 340 75% 55%;   /* Accent color */
}
```

### Adding Components

See [COMPONENT_LIBRARY.md](./COMPONENT_LIBRARY.md) for detailed instructions on:
- Creating new components
- Adding shadcn/ui components
- Using variants and animations
- Best practices

### Customizing Typography

Edit `tailwind.config.ts`:

```ts
typography: {
  DEFAULT: {
    css: {
      // Your custom prose styles
    },
  },
}
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🔧 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com)
- **Components**: [shadcn/ui](https://ui.shadcn.com) patterns
- **Icons**: [Lucide React](https://lucide.dev)
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Type Safety**: [TypeScript](https://www.typescriptlang.org)
- **Utilities**: [clsx](https://github.com/lukeed/clsx), [tailwind-merge](https://github.com/dcastil/tailwind-merge)

## 📚 Documentation

- [Component Library Guide](./COMPONENT_LIBRARY.md) - Comprehensive guide to components
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Next.js Docs](https://nextjs.org/docs)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🌟 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Components inspired by [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide](https://lucide.dev)

---

**Happy coding! 🚀**
