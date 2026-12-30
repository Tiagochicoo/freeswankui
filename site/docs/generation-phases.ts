import type { Doc } from "../doc-types"

export default {
  usage: `import { GenerationPhases } from "@/components/swank/generation-phases"

<GenerationPhases
  tokens={184}
  firstWord={2}
  phases={[
    { label: "Load model", ms: 420 },
    { label: "Read prompt", ms: 310 },
    { label: "Write", ms: 2280 },
  ]}
/>`,
  api: [
    {
      component: "GenerationPhases",
      props: [
        { name: "phases", type: "InferencePhase[]", description: "The parts of one request, in order." },
        { name: "tokens", type: "number", description: "Tokens it wrote. Used for the speed." },
        { name: "firstWord", type: "number", description: "Position of the phase where words start to appear. The first phase is 0." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "InferencePhase",
      props: [
        { name: "label", type: "string", description: "What happens in it." },
        { name: "ms", type: "number", description: "Milliseconds." },
      ],
    },
  ],
} satisfies Doc
