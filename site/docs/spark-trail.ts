import type { Doc } from "../doc-types"

export default {
  usage: `import { SparkTrail } from "@/components/swank/spark-trail"

<section className="relative overflow-hidden">
  <SparkTrail />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "SparkTrail",
      props: [
        { name: "colors", type: "string[]", default: "[\"#818cf8\",\"#e0e7ff\"]", description: "CSS colors to pick from." },
        { name: "idle", type: "boolean", default: "false", description: "Moves on its own until the pointer arrives. Handy for previews." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent and lets clicks through." },
      ],
    },
  ],
} satisfies Doc
