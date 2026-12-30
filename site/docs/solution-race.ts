import type { Doc } from "../doc-types"

export default {
  usage: `import { SolutionRace } from "@/components/swank/solution-race"

<SolutionRace
  attempts={[
    { id: "1", name: "Attempt 1", approach: "Cache it on the device", tests: [12, 12], seconds: 252, cost: 0.84, lines: 61 },
    { id: "2", name: "Attempt 2", approach: "Draw only what shows", tests: [10, 12], seconds: 188, cost: 0.52, lines: 143 },
  ]}
  kept={kept}
  onKeep={setKept}
/>`,
  api: [
    {
      component: "SolutionRace",
      props: [
        { name: "attempts", type: "Attempt[]", description: "The solutions, side by side. The one that passes the most tests is suggested, and the cheaper one on a tie." },
        { name: "kept", type: "string", description: "Id of the one that was picked. The others fade." },
        { name: "onKeep", type: "(id: string | undefined) => void", description: "Runs with the id, or undefined when the pick is taken back." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "Attempt",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "name", type: "string", description: "What it is called." },
        { name: "approach", type: "string", description: "How it solves the task." },
        { name: "tests", type: "[number, number]", description: "Tests passed and tests in total." },
        { name: "seconds", type: "number", description: "How long it took." },
        { name: "cost", type: "number", description: "In dollars." },
        { name: "lines", type: "number", description: "Lines of code it changed." },
        { name: "running", type: "boolean", description: "Not finished, so it cannot be kept yet. Optional." },
      ],
    },
  ],
} satisfies Doc
