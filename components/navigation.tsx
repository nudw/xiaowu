'use client'

import Link from 'next/link'
import { ThemeToggle } from './theme-toggle'

export function Navigation() {
  return (
    <nav className="border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            My Blog
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-gray-600 dark:hover:text-gray-400">
              Home
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  )
}
