import type { Doc } from "../doc-types"

export default {
  usage: `import { CaseStages } from "@/components/swank/case-stages"

<CaseStages
  title="Damaged box, Tom Reed"
  stages={[
    {
      id: "1",
      title: "Understand",
      milestone: "Facts are clear",
      reached: true,
      tasks: [{ id: "a", label: "Read the message", who: "Baton", state: "done" }],
    },
    {
      id: "2",
      title: "Decide",
      milestone: "Offer is approved",
      tasks: [{ id: "b", label: "Call the customer", who: "Mina Okoye", person: true, state: "optional" }],
    },
  ]}
  onStart={(task) => start(task)}
/>`,
  api: [
    {
      component: "CaseStages",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "stages", type: "CaseStage[]", description: "The phases of the case, in order." },
        { name: "onStart", type: "(task: string) => void", description: "Runs with the id of an optional task that was added to the plan." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "CaseTask",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "label", type: "string", description: "What has to be done." },
        { name: "who", type: "string", description: "Who does it." },
        { name: "person", type: "boolean", description: "Draws initials instead of an agent's face. Optional." },
        { name: "state", type: `"done" | "active" | "locked" | "optional"`, description: "An optional task gets a button to add it, a locked one waits for something else." },
        { name: "after", type: "string", description: "What must happen first, shown on a locked task. Optional." },
      ],
    },
    {
      component: "CaseStage",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "The name of the phase." },
        { name: "tasks", type: "CaseTask[]", description: "The work in it." },
        { name: "milestone", type: "string", description: "The goal that ends the phase." },
        { name: "reached", type: "boolean", description: "The goal has been met. Optional." },
      ],
    },
  ],
} satisfies Doc
