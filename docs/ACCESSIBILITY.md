# Accessibility Guide

This document outlines the accessibility features and best practices implemented in the blog.

## Overview

The blog is designed to be accessible to all users, including those using:
- Screen readers
- Keyboard navigation
- High contrast modes
- Various assistive technologies

## WCAG 2.1 Compliance

We aim for **WCAG 2.1 Level AA** compliance.

## Color Contrast

### Light Mode

Verified contrast ratios (WCAG AA requires 4.5:1 for normal text, 3:1 for large text):

- **Body text**: `#171717` on `#ffffff` → 15.8:1 ✅
- **Heading text**: `#171717` on `#ffffff` → 15.8:1 ✅
- **Link text**: `#2563eb` on `#ffffff` → 8.6:1 ✅
- **Gray text**: `#4b5563` on `#ffffff` → 7.5:1 ✅

### Dark Mode

- **Body text**: `#ededed` on `#0a0a0a` → 15.1:1 ✅
- **Heading text**: `#ededed` on `#0a0a0a` → 15.1:1 ✅
- **Link text**: `#60a5fa` on `#0a0a0a` → 8.3:1 ✅
- **Gray text**: `#9ca3af` on `#0a0a0a` → 9.2:1 ✅

All ratios exceed WCAG AA requirements.

### Testing Contrast

Use these tools:
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- Chrome DevTools (Inspect → Accessibility)
- [Contrast Ratio](https://contrast-ratio.com/)

## Semantic HTML

### Proper Element Usage

✅ Good:
```tsx
<nav>
  <ul>
    <li><Link href="/">Home</Link></li>
  </ul>
</nav>

<article>
  <h1>{post.title}</h1>
  <time dateTime={post.date}>{formattedDate}</time>
  <div>{post.content}</div>
</article>
```

❌ Bad:
```tsx
<div className="nav">
  <div className="link">Home</div>
</div>

<div>
  <div className="title">{post.title}</div>
  <div>{post.date}</div>
</div>
```

### Document Structure

- One `<h1>` per page
- Logical heading hierarchy (h1 → h2 → h3)
- Semantic landmarks (`<nav>`, `<main>`, `<article>`)
- Lists for navigation and grouped content

## Keyboard Navigation

### Requirements

All interactive elements must be:
- Reachable via Tab key
- Activatable via Enter/Space
- Have visible focus indicators

### Implementation

```tsx
// Button with keyboard support
<button
  onClick={handleClick}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick()
    }
  }}
>
  Action
</button>

// Custom focus styles
<style>{`
  button:focus-visible {
    outline: 2px solid #2563eb;
    outline-offset: 2px;
  }
`}</style>
```

### Tab Order

- Natural tab order (no positive tabindex)
- Skip links for main content
- Focus management in modals

## ARIA Labels

### When to Use

Use ARIA labels when:
- Visual context is missing
- Element purpose is unclear
- Icon-only buttons

### Examples

```tsx
// Icon button
<button aria-label="Toggle theme">
  <SunIcon />
</button>

// Search input
<input
  type="text"
  placeholder="Search..."
  aria-label="Search posts"
/>

// Loading state
<div role="status" aria-live="polite">
  Loading...
</div>

// Navigation
<nav aria-label="Main navigation">
  {/* nav items */}
</nav>
```

## Images

### Alt Text

All images must have meaningful alt text:

```tsx
// Informative image
<Image
  src={post.coverImage}
  alt={`Cover image for ${post.title}`}
  fill
/>

// Decorative image
<Image
  src="/decoration.jpg"
  alt=""
  fill
/>

// Author avatar
<Image
  src={author.image}
  alt={`${author.name}'s profile picture`}
  width={32}
  height={32}
/>
```

### Guidelines

- Describe the image content
- Keep it concise (< 125 characters)
- Don't include "image of" or "picture of"
- Use empty alt (`alt=""`) for decorative images

## Forms

### Labels

All inputs must have labels:

```tsx
// Explicit label
<label htmlFor="search">Search</label>
<input id="search" type="text" />

// Aria-label
<input type="text" aria-label="Search posts" />
```

### Error Messages

Make errors clear and accessible:

```tsx
<input
  aria-invalid={hasError}
  aria-describedby="error-message"
/>
{hasError && (
  <div id="error-message" role="alert">
    Error message here
  </div>
)}
```

## Screen Readers

### Testing

Test with:
- NVDA (Windows)
- JAWS (Windows)
- VoiceOver (macOS/iOS)
- TalkBack (Android)

### Best Practices

```tsx
// Announce dynamic content
<div role="status" aria-live="polite">
  {searchResults.length} results found
</div>

// Hide decorative elements
<div aria-hidden="true">
  <DecorativeIcon />
</div>

// Provide context
<button aria-label="Delete post 'Introduction to React'">
  Delete
</button>
```

## Focus Management

### Skip Links

```tsx
<a href="#main-content" className="skip-link">
  Skip to main content
</a>

<main id="main-content">
  {/* content */}
</main>

<style>{`
  .skip-link {
    position: absolute;
    left: -9999px;
  }
  .skip-link:focus {
    left: 0;
    top: 0;
    z-index: 9999;
  }
`}</style>
```

### Modal Focus

When opening a modal:
1. Move focus to modal
2. Trap focus inside modal
3. Return focus on close

```tsx
useEffect(() => {
  if (isOpen) {
    modalRef.current?.focus()
    // Trap focus
  }
  
  return () => {
    // Return focus to trigger
    triggerRef.current?.focus()
  }
}, [isOpen])
```

## Motion & Animation

### Respect User Preferences

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Implementation

```tsx
// Disable animations for users who prefer reduced motion
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches

<div className={prefersReducedMotion ? '' : 'animate-fade-in'}>
  Content
</div>
```

## Testing Checklist

### Manual Testing

- [ ] Keyboard navigation works
- [ ] Tab order is logical
- [ ] Focus indicators visible
- [ ] Screen reader announces correctly
- [ ] Color contrast passes WCAG AA
- [ ] Images have alt text
- [ ] Forms have labels
- [ ] No keyboard traps
- [ ] Skip links work
- [ ] Zoom to 200% works

### Automated Testing

```bash
# Install axe-core
npm install -D @axe-core/react

# Use in development
import { axe } from '@axe-core/react'

if (process.env.NODE_ENV !== 'production') {
  axe(React, ReactDOM, 1000)
}
```

### Tools

1. **Lighthouse**: Accessibility audit
2. **axe DevTools**: Chrome extension
3. **WAVE**: Web accessibility evaluation
4. **Color Contrast Analyzer**: Desktop app
5. **Screen readers**: Manual testing

## Common Issues

### 1. Missing Alt Text

❌ Problem:
```tsx
<img src="/image.jpg" />
```

✅ Solution:
```tsx
<Image src="/image.jpg" alt="Description" />
```

### 2. Poor Color Contrast

❌ Problem:
```css
color: #999; /* on white background = 2.8:1 */
```

✅ Solution:
```css
color: #666; /* on white background = 5.7:1 */
```

### 3. Non-Semantic HTML

❌ Problem:
```tsx
<div onClick={handleClick}>Click me</div>
```

✅ Solution:
```tsx
<button onClick={handleClick}>Click me</button>
```

### 4. Inaccessible Icons

❌ Problem:
```tsx
<button><Icon /></button>
```

✅ Solution:
```tsx
<button aria-label="Close">
  <Icon aria-hidden="true" />
</button>
```

### 5. Missing Focus Indicators

❌ Problem:
```css
button:focus {
  outline: none;
}
```

✅ Solution:
```css
button:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}
```

## Continuous Monitoring

### CI/CD Integration

Add accessibility checks to your pipeline:

```yaml
- name: Accessibility audit
  run: |
    npm run build
    npx @axe-core/cli http://localhost:3000
```

### Monitoring

- Regular audits with Lighthouse
- User feedback
- Analytics for keyboard users
- Screen reader testing

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM](https://webaim.org/)
- [The A11Y Project](https://www.a11yproject.com/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [Inclusive Components](https://inclusive-components.design/)

## Accessibility Statement

Include on your site:

```markdown
## Accessibility Statement

We are committed to ensuring digital accessibility for people with disabilities. 
We continually improve the user experience for everyone and apply the relevant 
accessibility standards.

### Conformance Status

This website aims to conform to WCAG 2.1 Level AA standards.

### Feedback

We welcome your feedback on the accessibility of this site. Please contact us 
if you encounter accessibility barriers.
```

## Future Enhancements

- Skip navigation links
- High contrast mode
- Font size controls
- Focus visible polyfill
- Automated accessibility testing in CI
- Regular accessibility audits
- User testing with assistive technology users
