import type { Doc } from "../doc-types"

export default {
  usage: `import { ScoreCutoff } from "@/components/swank/score-cutoff"

<ScoreCutoff
  query="Can I return a washed apron?"
  chunks={[
    { id: "1", text: "Wash linen aprons at 40 degrees", source: "Care guide", similarity: 0.91, relevance: 0.34 },
    { id: "2", text: "Washed items get store credit", source: "Returns policy", similarity: 0.84, relevance: 0.97 },
  ]}
/>`,
  api: [
    {
      component: "ScoreCutoff",
      props: [
        { name: "query", type: "string", description: "What was searched for." },
        { name: "chunks", type: "RankedChunk[]", description: "The results, in any order. A switch sorts them by either score." },
        { name: "keep", type: "number", default: "3", description: "Results the model reads at the start. The buttons on the line change it." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "RankedChunk",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "text", type: "string", description: "What the passage says, on up to two lines." },
        { name: "source", type: "string", description: "Where it is from." },
        { name: "similarity", type: "number", description: "The score of the first search, 0 to 1." },
        { name: "relevance", type: "number", description: "The score after a second look, 0 to 1." },
      ],
    },
  ],
} satisfies Doc
