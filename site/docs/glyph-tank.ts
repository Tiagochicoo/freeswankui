import type { Doc } from "../doc-types"

export default {
  usage: `import { GlyphTank } from "@/components/swank/glyph-tank"

<section className="relative overflow-hidden">
  <GlyphTank />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "GlyphTank",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#0ea5e9\",\"#38bdf8\",\"#6366f1\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
