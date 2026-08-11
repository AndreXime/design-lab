declare module '*.mdx' {
  import type { ComponentType } from 'react'
  import type { TechniqueMeta } from './techniques/types'

  export const docs: TechniqueMeta
  const MDXComponent: ComponentType
  export default MDXComponent
}
