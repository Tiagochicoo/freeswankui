import type { Doc } from "../doc-types"

export default {
  usage: `import { TaskSuggestions } from "@/components/swank/task-suggestions"

<TaskSuggestions tasks={tasks} added={added} onAdd={onAdd} onUndo={onUndo} />`,
  api: [
    {
      component: "TaskSuggestions",
      props: [
        { name: "tasks", type: "SuggestedTask[]", description: "The tasks to show." },
        { name: "added", type: "string[]", description: "Ids of the ones already added." },
        { name: "onAdd", type: "(ids: string[]) => void", description: "Called with what was added." },
        { name: "onUndo", type: "(id: string) => void", description: "Called when the person undoes it." },
      ],
    },
  ],
} satisfies Doc
