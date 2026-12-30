import type { Doc } from "../doc-types"

export default {
  usage: `import { HalftoneDrift } from "@/components/swank/halftone-drift"

<section className="relative overflow-hidden">
  <HalftoneDrift />
  <div className="relative">Your content</div>
</section>`,
  examples: [
    { file: "spiral", title: "Spiral", description: "The same print screen turning around a center, in color." },
  ],
  api: [
    {
      component: "HalftoneDrift",
      props: [
        { name: "pattern", type: `"clouds" | "spiral"`, default: `"clouds"`, description: "Clouds that drift past, or arms that turn around the middle." },
        { name: "colors", type: "[string, string, string]", description: "Three CSS colors. Clouds come in grey and the spiral in pink, purple and indigo." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
