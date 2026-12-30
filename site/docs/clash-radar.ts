import type { Doc } from "../doc-types"

export default {
  when: "Use it to watch files while agents work. To settle clashes one after the other, use the work conflicts.",
  usage: `import { ClashRadar } from "@/components/swank/clash-radar"

<ClashRadar
  clashes={[
    { id: "1", file: "map/route.ts", agents: ["Moss", "Wren"], near: 0.86, angle: 310 },
    { id: "2", file: "readme.md", agents: ["Sage", "Wren"], near: 0.15, angle: 230 },
  ]}
  onHold={(id) => pause(id)}
/>`,
  api: [
    {
      component: "ClashRadar",
      props: [
        { name: "clashes", type: "Clash[]", description: "The files that more than one agent has open. The closest one is selected at the start." },
        { name: "onHold", type: "(id: string) => void", description: "Adds a button that pauses one of the agents. Runs with the id of the clash." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "Clash",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "file", type: "string", description: "The file they share." },
        { name: "agents", type: "string[]", description: "Who is working on it." },
        { name: "near", type: "number", description: "0 to 1, 1 is colliding now." },
        { name: "angle", type: "number", description: "Where it sits around the radar, in degrees. Spread them out so the dots do not overlap." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Selects the dot in focus." },
  ],
} satisfies Doc
