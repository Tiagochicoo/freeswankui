import type { Doc } from "../doc-types"

export default {
  usage: `import { MeteorShower } from "@/components/swank/meteor-shower"

<section className="relative overflow-hidden">
  <MeteorShower />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "MeteorShower",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#818cf8\",\"#c4b5fd\",\"#38bdf8\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
