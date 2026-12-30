import type { Doc } from "../doc-types"

export default {
  usage: `import { HandoffGantt } from "@/components/swank/handoff-gantt"

<HandoffGantt label={label} groups={groups} start={start} end={end} ticks={ticks} formatTick={formatTick} resultLabel={resultLabel} />`,
  api: [
    {
      component: "HandoffGantt",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "groups", type: "GanttGroup[]", description: "The groups, in order." },
        { name: "start", type: "number", description: "Required." },
        { name: "end", type: "number", description: "Required." },
        { name: "ticks", type: "number[]", description: "Required." },
        { name: "formatTick", type: "(value: number) => string", description: "Required." },
        { name: "resultLabel", type: "string", description: "Heading of the last column." },
        { name: "selected", type: "string", description: "The selected item." },
        { name: "onSelect", type: "(id: string) => void", description: "Called with the item the person picks." },
      ],
    },
  ],
} satisfies Doc
