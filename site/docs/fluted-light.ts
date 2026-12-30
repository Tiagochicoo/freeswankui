import type { Doc } from "../doc-types"

export default {
  usage: `import { FlutedLight } from "@/components/swank/fluted-light"

<section className="relative overflow-hidden">
  <FlutedLight />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "FlutedLight",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#fb923c\",\"#f43f5e\",\"#6366f1\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
