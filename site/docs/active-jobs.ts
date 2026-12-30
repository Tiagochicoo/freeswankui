import type { Doc } from "../doc-types"

export default {
  usage: `import { RunningTasks } from "@/components/swank/active-jobs"

<RunningTasks tasks={tasks} onPause={onPause} />`,
  api: [
    {
      component: "RunningTasks",
      props: [
        { name: "tasks", type: "BackgroundTask[]", description: "The tasks to show." },
        { name: "onPause", type: "(id: string, paused: boolean) => void", description: "Runs with the id, and whether the job is now paused." },
        { name: "onOpen", type: "(id: string) => void", description: "Called when the person opens it." },
      ],
    },
    {
      component: "ActiveJobs",
      props: [
        { name: "tasks", type: "BackgroundTask[]", description: "The tasks to show." },
        { name: "onPause", type: "(id: string, paused: boolean) => void", description: "Runs with the id, and whether the job is now paused." },
        { name: "onOpen", type: "(id: string) => void", description: "Called when the person opens it." },
      ],
    },
  ],
} satisfies Doc
