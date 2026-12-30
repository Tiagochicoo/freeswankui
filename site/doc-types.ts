/** The written part of an item's page. Everything is optional, and a section without content is left out. */
export type Doc = {
  /** When to pick it, and what to use instead. */
  when?: string
  /** The import and the smallest useful JSX. */
  usage?: string
  /** Each one is a file with a default export at site/examples/<item>/<file>.tsx. */
  examples?: { file: string; title: string; description?: string }[]
  /** One table per exported component. */
  api?: { component: string; props: { name: string; type: string; default?: string; description: string }[] }[]
  keyboard?: { keys: string; action: string }[]
}
