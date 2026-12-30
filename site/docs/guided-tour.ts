import type { Doc } from "../doc-types"

export default {
  usage: `import { GuidedTour } from "@/components/swank/guided-tour"

<GuidedTour steps={steps} open={open} onClose={onClose} />`,
  api: [
    {
      component: "GuidedTour",
      props: [
        { name: "steps", type: "TourStep[]", description: "The steps, in order." },
        { name: "open", type: "boolean", description: "Required." },
        { name: "onClose", type: "(finished: boolean) => void", description: "`finished` is true when the last step was reached." },
        { name: "padding", type: "number", default: "6", description: "Space around the part, in pixels." },
        { name: "finishLabel", type: "string", default: '"Done"', description: "" },
      ],
    },
  ],
} satisfies Doc
