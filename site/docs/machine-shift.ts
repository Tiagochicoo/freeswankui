import type { Doc } from "../doc-types"

export default {
  usage: `import { MachineShift } from "@/components/swank/machine-shift"

<MachineShift machines={machines} onReason={onReason} reasons={reasons} start={start} />`,
  api: [
    {
      component: "MachineShift",
      props: [
        { name: "machines", type: "ShiftMachine[]", description: "One bar for each machine." },
        {
          name: "onReason",
          type: "(machine: string, span: string, reason: string) => void",
          description: "Called with the reason someone picks for a stop.",
        },
        { name: "reasons", type: "string[]", description: "The reasons to choose from." },
        { name: "start", type: "number", description: "When the shift began, in minutes after midnight." },
        { name: "length", type: "number", default: "480", description: "Length of the shift in minutes." },
      ],
    },
  ],
} satisfies Doc
