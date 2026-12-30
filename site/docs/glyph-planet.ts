import type { Doc } from "../doc-types"

export default {
  usage: `import { GlyphPlanet } from "@/components/swank/glyph-planet"

<section className="relative overflow-hidden">
  <GlyphPlanet />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "GlyphPlanet",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#71717a\",\"#f59e0b\",\"#fb7185\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
