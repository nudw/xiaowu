interface MDXContentProps {
  code: string
}

export function MDXContent({ code }: MDXContentProps) {
  return (
    <div 
      className="prose dark:prose-invert max-w-none prose-headings:scroll-mt-20"
      dangerouslySetInnerHTML={{ __html: code }}
    />
  )
}
