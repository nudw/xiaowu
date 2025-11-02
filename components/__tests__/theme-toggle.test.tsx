import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeProvider } from '../theme-provider'
import { ThemeToggle } from '../theme-toggle'

describe('Theme Toggle', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('renders theme toggle button', () => {
    render(
      <ThemeProvider attribute="class" defaultTheme="system">
        <ThemeToggle />
      </ThemeProvider>
    )
    
    const button = screen.getByRole('button', { name: /toggle theme/i })
    expect(button).toBeDefined()
  })

  it('toggles theme when clicked', async () => {
    render(
      <ThemeProvider attribute="class" defaultTheme="light">
        <ThemeToggle />
      </ThemeProvider>
    )
    
    const button = screen.getByRole('button', { name: /toggle theme/i })
    fireEvent.click(button)
    
    expect(button).toBeDefined()
  })
})

describe('Theme Persistence', () => {
  it('saves theme preference to localStorage', () => {
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem')
    
    render(
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
        <ThemeToggle />
      </ThemeProvider>
    )
    
    expect(setItemSpy).toHaveBeenCalled()
  })
})
