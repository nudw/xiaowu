# Theme Persistence

This document explains how dark/light theme persistence is implemented in the blog.

## Implementation

The blog uses `next-themes` library which provides automatic theme persistence through localStorage.

### Key Components

1. **ThemeProvider** (`components/theme-provider.tsx`)
   - Wraps the entire application
   - Manages theme state
   - Persists to localStorage automatically
   - Supports system preference detection

2. **ThemeToggle** (`components/theme-toggle.tsx`)
   - UI component for switching themes
   - Shows appropriate icon for current theme
   - Accessible with proper ARIA labels

### Configuration

In `app/layout.tsx`:

```tsx
<ThemeProvider
  attribute="class"           // Uses Tailwind's class-based dark mode
  defaultTheme="system"       // Defaults to system preference
  enableSystem                // Enables system theme detection
  disableTransitionOnChange   // Prevents flash during theme change
>
  {children}
</ThemeProvider>
```

## How It Works

1. **Initial Load**: 
   - Checks localStorage for saved preference
   - Falls back to system preference if no saved value
   - Falls back to defaultTheme if system preference unavailable

2. **Theme Toggle**:
   - User clicks toggle button
   - Theme state updates
   - Automatically saved to localStorage
   - CSS classes applied to `<html>` element

3. **Persistence**:
   - Theme preference stored in localStorage
   - Key: `theme` (default)
   - Value: `'light'`, `'dark'`, or `'system'`

## Accessibility

- Proper color contrast in both themes
- ARIA labels on toggle button
- No flash of wrong theme on page load
- Respects user's system preferences

## Testing

Theme persistence is tested in:
- `components/__tests__/theme-toggle.test.tsx`
- Tests verify localStorage interaction
- Tests verify theme switching functionality

## Browser Compatibility

The theme system works in all modern browsers that support:
- localStorage API
- CSS custom properties
- prefers-color-scheme media query (for system theme)

## Customization

To modify theme behavior:

1. **Change default theme**: Modify `defaultTheme` prop in layout
2. **Disable system theme**: Set `enableSystem={false}`
3. **Add custom themes**: Extend Tailwind config
4. **Modify storage key**: Use `storageKey` prop

Example:
```tsx
<ThemeProvider
  attribute="class"
  defaultTheme="dark"
  storageKey="blog-theme"
>
  {children}
</ThemeProvider>
```
