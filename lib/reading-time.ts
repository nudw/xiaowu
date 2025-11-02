export function calculateReadingTime(text: string): number {
  const wordsPerMinute = 200
  const wordCount = text.trim().split(/\s+/g).length
  return Math.ceil(wordCount / wordsPerMinute)
}
