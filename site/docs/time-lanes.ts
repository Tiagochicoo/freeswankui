import type { Doc } from "../doc-types"

export default {
  usage: `import { TimeLanes } from "@/components/swank/time-lanes"

<TimeLanes label={label} lanes={lanes} start={start} end={end} />`,
  api: [
    {
      component: "TimeLanes",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "lanes", type: "Lane[]", description: "The rows, one per agent or person." },
        { name: "start", type: "number", description: "Required." },
        { name: "end", type: "number", description: "Required." },
        { name: "now", type: "number", description: "Draws a line at this time." },
        { name: "ticks", type: "number[]", description: "" },
        { name: "formatTick", type: "(value: number) => string", default: "String", description: "" },
        { name: "links", type: "[string, string][]", description: "Pairs of bar ids to join with a curve." },
        { name: "selected", type: "string", description: "The selected item." },
        { name: "onSelect", type: "(id: string) => void", description: "Called with the item the person picks." },
        { name: "labelWidth", type: "number", default: "132", description: "Width of the label column." },
        { name: "laneHeight", type: "number", default: "40", description: "" },
      ],
    },
  ],
} satisfies Doc
