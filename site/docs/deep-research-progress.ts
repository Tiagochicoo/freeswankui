import type { Doc } from "../doc-types"

export default {
  usage: `import { DeepResearchProgress } from "@/components/swank/deep-research-progress"

<DeepResearchProgress question={question} sources={sources} sections={sections} />`,
  api: [
    {
      component: "DeepResearchProgress",
      props: [
        { name: "question", type: "string", description: "Required." },
        { name: "sources", type: "ResearchSource[]", description: "The sources to list." },
        { name: "sections", type: "ResearchSection[]", description: "Required." },
      ],
    },
  ],
} satisfies Doc
