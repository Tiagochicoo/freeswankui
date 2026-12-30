import type { Doc } from "../doc-types"

export default {
  usage: `import { FirstLight } from "@/components/swank/first-light"

<section className="relative overflow-hidden">
  <FirstLight />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "FirstLight",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#4f46e5\",\"#c084fc\",\"#fed7aa\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
