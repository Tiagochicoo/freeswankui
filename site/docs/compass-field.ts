import type { Doc } from "../doc-types"

export default {
  usage: `import { CompassField } from "@/components/swank/compass-field"

<section className="relative overflow-hidden">
  <CompassField />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "CompassField",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#a1a1aa\",\"#6366f1\",\"#ec4899\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
