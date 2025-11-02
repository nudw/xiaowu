import Image from 'next/image'
import { DetailedHTMLProps, HTMLAttributes } from 'react'

export const mdxComponents = {
  Image,
  h1: (props: DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>) => (
    <h1 id={props.children?.toString().toLowerCase().replace(/\s+/g, '-')} {...props} />
  ),
  h2: (props: DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>) => (
    <h2 id={props.children?.toString().toLowerCase().replace(/\s+/g, '-')} {...props} />
  ),
  h3: (props: DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>) => (
    <h3 id={props.children?.toString().toLowerCase().replace(/\s+/g, '-')} {...props} />
  ),
  h4: (props: DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>) => (
    <h4 id={props.children?.toString().toLowerCase().replace(/\s+/g, '-')} {...props} />
  ),
}
