import type { Doc } from "../doc-types"

export default {
  usage: `import { ProgressButton } from "@/components/swank/progress-button"

<ProgressButton onRun={onRun}>...</ProgressButton>`,
  api: [
    {
      component: "ProgressButton",
      props: [
        { name: "children", type: "React.ReactNode", description: "The content." },
        {
          name: "onRun",
          type: "(report: (share: number) => void) => Promise<unknown>",
          description: "Does the work. Call `report` with 0 to 1 to fill the button, and throw when it fails.",
        },
        { name: "icon", type: "React.ReactNode", description: "An icon shown before the text." },
        { name: "busyLabel", type: "string", default: '"Working"', description: "" },
        { name: "doneLabel", type: "string", default: '"Done"', description: "" },
        { name: "failedLabel", type: "string", default: '"Try again"', description: "" },
        { name: "reset", type: "number", default: "2200", description: "Milliseconds until it is ready to press again. 0 keeps the result." },
      ],
    },
  ],
} satisfies Doc
