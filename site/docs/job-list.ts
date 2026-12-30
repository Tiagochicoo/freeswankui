import type { Doc } from "../doc-types"

export default {
  usage: `import { JobList } from "@/components/swank/job-list"

<JobList
  tasks={tasks}
  onAction={(id, action) => {
    if (action === "approve") approve(id)
  }}
/>`,
  api: [
    {
      component: "JobList",
      props: [
        { name: "tasks", type: "InboxTask[]", description: "The jobs, in the order they should show. The first one starts unfolded." },
        { name: "onAction", type: `(id: string, action: "approve" | "reject" | "retry" | "open") => void`, description: "Runs with the id and what was pressed. Change the state of the task yourself." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "InboxTask",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "title", type: "string", description: "What the job is." },
        { name: "state", type: `"Needs you" | "Working" | "Failed" | "Done"`, description: "Decides the badge and the buttons. Needs you gets Approve and Reject, Failed gets Retry, the others get Open." },
        { name: "when", type: "string", description: `How long ago it changed, such as "2 min". Hidden on phones.` },
        { name: "note", type: "string", description: `A few words after the name of the agent, such as "reading page 4 of 9".` },
        { name: "steps", type: "string[]", description: "What it has done so far, shown when the row is open." },
      ],
    },
  ],
  keyboard: [
    { keys: "← →", action: "Moves between the filters." },
    { keys: "Enter, Space", action: "Folds or unfolds the row in focus." },
  ],
} satisfies Doc
