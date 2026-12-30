import type { Doc } from "../doc-types"

export default {
  usage: `import { EvidenceLine } from "@/components/swank/evidence-line"

<EvidenceLine
  question="Will a second shop pay off?"
  shown={2}
  sources={[
    { title: "Rents fell this year", pull: 0.35 },
    { title: "Two bakeries closed nearby", pull: -0.55 },
  ]}
/>`,
  api: [
    {
      component: "EvidenceLine",
      props: [
        { name: "question", type: "string", description: "A question with a yes or a no." },
        { name: "sources", type: "Evidence[]", description: "What was read, in order. Each one moves the line." },
        { name: "shown", type: "number", default: "sources.length", description: "Sources read so far. The rest waits in gray." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "Evidence",
      props: [
        { name: "title", type: "string", description: "What it says." },
        { name: "pull", type: "number", description: "How far it pulls, from -1 (no) to 1 (yes)." },
      ],
    },
  ],
} satisfies Doc
