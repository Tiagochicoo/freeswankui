import type { Doc } from "../doc-types"

export default {
  usage: `import { RunSubway } from "@/components/swank/run-subway"

<RunSubway
  columns={4}
  rows={2}
  lines={[
    {
      agent: "Wick",
      tone: "blue",
      train: 0.5,
      stations: [
        { x: 0, y: 1, label: "Plan", done: true, change: true },
        { x: 3, y: 1, label: "Report", change: true },
      ],
    },
    {
      agent: "Finch",
      tone: "violet",
      stations: [
        { x: 0, y: 1, label: "", change: true },
        { x: 1, y: 0, label: "Search", above: true },
        { x: 3, y: 1, label: "", change: true },
      ],
    },
  ]}
/>`,
  api: [
    {
      component: "RunSubway",
      props: [
        { name: "lines", type: "SubwayLine[]", description: "One line for each agent. Lines that meet share a station, so give only one of them its label." },
        { name: "columns", type: "number", default: "8", description: "Columns of the map." },
        { name: "rows", type: "number", default: "3", description: "Rows of the map." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "SubwayStop",
      props: [
        { name: "x", type: "number", description: "Column, starting at 0. Halves are fine." },
        { name: "y", type: "number", description: "Row, starting at 0." },
        { name: "label", type: "string", description: "What happens here." },
        { name: "change", type: "boolean", description: "Lines meet here, so it is drawn larger. Optional." },
        { name: "done", type: "boolean", description: "The agent has been here. Optional." },
        { name: "above", type: "boolean", description: "Puts the label over the line. Optional." },
      ],
    },
    {
      component: "SubwayLine",
      props: [
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "tone", type: "Tone", description: "The color of the line." },
        { name: "stations", type: "SubwayStop[]", description: "The stops, in order." },
        { name: "train", type: "number", description: "Where the agent is, from 0 at the first stop to 1 at the last. Optional." },
      ],
    },
  ],
} satisfies Doc
