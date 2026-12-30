import type { Doc } from "../doc-types"

export default {
  usage: `import { EmberRise } from "@/components/swank/ember-rise"

<section className="relative overflow-hidden">
  <EmberRise />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "EmberRise",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#f97316\",\"#fbbf24\",\"#ef4444\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
