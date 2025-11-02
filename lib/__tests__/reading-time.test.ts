import { describe, it, expect } from 'vitest'
import { calculateReadingTime } from '../reading-time'

describe('calculateReadingTime', () => {
  it('calculates reading time for short text', () => {
    const text = 'This is a short text with only ten words here.'
    const readingTime = calculateReadingTime(text)
    expect(readingTime).toBe(1)
  })

  it('calculates reading time for medium text', () => {
    const words = Array(300).fill('word').join(' ')
    const readingTime = calculateReadingTime(words)
    expect(readingTime).toBe(2)
  })

  it('calculates reading time for long text', () => {
    const words = Array(1000).fill('word').join(' ')
    const readingTime = calculateReadingTime(words)
    expect(readingTime).toBe(5)
  })

  it('handles empty text', () => {
    const readingTime = calculateReadingTime('')
    expect(readingTime).toBe(0)
  })

  it('handles text with extra whitespace', () => {
    const text = 'Word   word    word     word'
    const readingTime = calculateReadingTime(text)
    expect(readingTime).toBe(1)
  })

  it('rounds up to nearest minute', () => {
    const words = Array(201).fill('word').join(' ')
    const readingTime = calculateReadingTime(words)
    expect(readingTime).toBe(2)
  })
})
