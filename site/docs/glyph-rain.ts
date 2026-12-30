import type { Doc } from "../doc-types"

export default {
  usage: `import { GlyphRain } from "@/components/swank/glyph-rain"

<section className="relative overflow-hidden">
  <GlyphRain />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "GlyphRain",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#16a34a\",\"#22c55e\",\"#86efac\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
