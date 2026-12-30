import type { Doc } from "../doc-types"

export default {
  usage: `import { TaskCard } from "@/components/swank/task-card"

<TaskCard title={title} state={state} />`,
  api: [
    {
      component: "TaskCard",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "description", type: "string", description: "A second line under the title." },
        { name: "state", type: "TaskState", description: "Required." },
        { name: "priority", type: '"Low" | "Medium" | "High"', description: "" },
        { name: "due", type: "string", description: "" },
        { name: "people", type: "string[]", description: "" },
        { name: "comments", type: "number", description: "" },
        { name: "files", type: "number", description: "The files to show." },
        { name: "subtasks", type: "Subtask[]", description: "" },
        { name: "onSubtask", type: "(id: string, done: boolean) => void", description: "" },
        { name: "onOpen", type: "() => void", description: "Makes the title a button." },
        { name: "menu", type: "MenuItem[]", description: "Rows for the menu in the corner." },
      ],
    },
  ],
} satisfies Doc
