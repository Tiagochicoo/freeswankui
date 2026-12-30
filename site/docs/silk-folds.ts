import type { Doc } from "../doc-types"

export default {
  usage: `import { SilkFolds } from "@/components/swank/silk-folds"

<section className="relative overflow-hidden">
  <SilkFolds />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "SilkFolds",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#1e1b4b\",\"#4f46e5\",\"#c7d2fe\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
