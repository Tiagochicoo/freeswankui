import type { Doc } from "../doc-types"

export default {
  usage: `import { ContextMap } from "@/components/swank/context-map"

<ContextMap parts={parts} label={label} tokens={tokens} limit={limit} />`,
  api: [
    {
      component: "ContextMap",
      props: [
        { name: "parts", type: "{ id: string", description: "Required." },
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "tokens", type: "number", description: "Required." },
        { name: "tone", type: "Tone }[]", description: "The color." },
        { name: "limit", type: "number", description: "The amount that counts as full." },
      ],
    },
  ],
} satisfies Doc
