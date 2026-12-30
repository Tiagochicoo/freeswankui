import type { Doc } from "../doc-types"

export default {
  usage: `import { DitherDunes } from "@/components/swank/dither-dunes"

<section className="relative overflow-hidden">
  <DitherDunes />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "DitherDunes",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#2563eb\",\"#60a5fa\",\"#dbeafe\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
