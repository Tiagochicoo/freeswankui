import type { Doc } from "../doc-types"

export default {
  usage: `import { EveningLines } from "@/components/swank/evening-lines"

<section className="relative overflow-hidden">
  <EveningLines />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "EveningLines",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#4f46e5\",\"#d946ef\",\"#fdba74\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
