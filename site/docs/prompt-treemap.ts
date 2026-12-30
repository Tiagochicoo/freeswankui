import type { Doc } from "../doc-types"

export default {
  usage: `import { PromptTreemap } from "@/components/swank/prompt-treemap"

<PromptTreemap parts={parts} label={label} tokens={tokens} limit={limit} />`,
  api: [
    {
      component: "PromptTreemap",
      props: [
        { name: "parts", type: "{ id: string", description: "What the prompt is made of, each with its tokens." },
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "tokens", type: "number", description: "How long this part is." },
        { name: "tone", type: "Tone }[]", description: "The color." },
        { name: "limit", type: "number", description: "The amount that counts as full." },
      ],
    },
  ],
} satisfies Doc
