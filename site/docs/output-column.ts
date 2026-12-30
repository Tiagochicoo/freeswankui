import type { Doc } from "../doc-types"

export default {
  usage: `import { OutputColumn } from "@/components/swank/output-column"

<OutputColumn
  title="In progress"
  tasks={[{ id: "1", agent: "Finch", title: "Compare suppliers", log: "read row 40 of 112", working: true }]}
/>`,
  api: [
    {
      component: "OutputColumn",
      props: [
        { name: "title", type: "string", description: "Name of the column." },
        { name: "tasks", type: "LoggedTask[]", description: "One card each. Change its log and the new line pushes the last one up, without moving the cards." },
        { name: "className", type: "string", description: "Extra classes for the column." },
      ],
    },
  ],
} satisfies Doc
