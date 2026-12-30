import type { Doc } from "../doc-types"

export default {
  usage: `import { WordCube } from "@/components/swank/word-cube"

<WordCube words={["Kind", "Curious", "Patient"]} />`,
  api: [
    {
      component: "WordCube",
      props: [
        { name: "words", type: "string[]", description: "Up to six words, one per side." },
        { name: "size", type: "number", default: "180", description: "The length of an edge in pixels." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
