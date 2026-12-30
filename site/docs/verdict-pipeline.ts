import type { Doc } from "../doc-types"

export default {
  usage: `import { VerdictPipeline } from "@/components/swank/verdict-pipeline"

<VerdictPipeline
  stages={[
    {
      id: "1",
      title: "Read",
      icon: <FileText />,
      received: "A 14 page application",
      decided: "All sections are there",
      passed: "Budget and plan",
      state: "done",
    },
    {
      id: "2",
      title: "Score",
      icon: <ChartColumn />,
      received: "The plan",
      decided: "Strong idea, thin timeline",
      passed: "82 of 100 points",
      sure: 0.86,
      state: "running",
    },
  ]}
/>`,
  api: [
    {
      component: "VerdictPipeline",
      props: [
        { name: "stages", type: "VerdictStage[]", description: "The stages, in order. Select one to read it." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "VerdictStage",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "The name of the stage." },
        { name: "icon", type: "React.ReactNode", description: "A small icon." },
        { name: "received", type: "string", description: "What it was given." },
        { name: "decided", type: "string", description: "What it made of that." },
        { name: "passed", type: "string", description: "What it gave to the next stage. Shown once it is done." },
        { name: "sure", type: "number", description: "How sure it was, 0 to 1. Optional." },
        { name: "state", type: `"done" | "running" | "waiting" | "stopped"`, description: "Stopped ends the line here." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Selects the stage in focus." },
  ],
} satisfies Doc
