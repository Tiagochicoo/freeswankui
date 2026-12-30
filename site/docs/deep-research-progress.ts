import type { Doc } from "../doc-types"

export default {
  usage: `import { DeepResearchProgress } from "@/components/swank/deep-research-progress"

<DeepResearchProgress
  question="Should the bakery open a second shop?"
  sources={[{ title: "Shop rents by street", site: "City Office", section: 0 }]}
  sections={[{ title: "Location", text: "Rent there is 20% lower than in Lisbon." }]}
/>`,
  api: [
    {
      component: "DeepResearchProgress",
      props: [
        { name: "question", type: "string", description: "The title." },
        { name: "sources", type: "ResearchSource[]", description: "Pages in the order they are read, each with the position of the section it feeds." },
        { name: "sections", type: "ResearchSection[]", description: "Parts of the answer. The text fills in as its sources arrive." },
        { name: "speed", type: "number", default: "900", description: "Milliseconds per source." },
        { name: "startAt", type: "number", default: "0", description: "Sources already read when it first shows." },
      ],
    },
  ],
} satisfies Doc
