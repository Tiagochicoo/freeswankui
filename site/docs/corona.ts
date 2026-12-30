import type { Doc } from "../doc-types"

export default {
  usage: `import { Corona } from "@/components/swank/corona"

<section className="relative overflow-hidden">
  <Corona />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "Corona",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#4338ca\",\"#818cf8\",\"#f9a8d4\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
