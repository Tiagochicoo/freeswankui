import type { Doc } from "../doc-types"

export default {
  usage: `import { AssignTasks } from "@/components/swank/assign-tasks"

<AssignTasks
  agents={[
    { name: "Finch", job: "Looks things up", capacity: 3 },
    { name: "Nib", job: "Writes", capacity: 2 },
  ]}
  tasks={tasks}
  onAssign={(id, agent) => setTasks(tasks.map((task) => (task.id === id ? { ...task, agent } : task)))}
/>`,
  api: [
    {
      component: "AssignTasks",
      props: [
        { name: "agents", type: "{ name: string; job: string; capacity: number }[]", description: "Who can take work: a name, what it does, and how many tasks it can hold at once." },
        { name: "tasks", type: "DelegateTask[]", description: "All tasks. Those without an agent wait in the list of unassigned ones." },
        { name: "onAssign", type: "(task: string, agent: string | undefined) => void", description: "Runs with the task and its new agent, or undefined when it is taken back. An agent that is full takes nothing more." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "DelegateTask",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "What has to be done." },
        { name: "tag", type: "string", description: "A second line, such as when it is due." },
        { name: "tone", type: "Tone", description: "The color of its dot." },
        { name: "agent", type: "string", description: "Who has it. Optional." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Opens the menu of a task, which does the same as dragging it." },
  ],
} satisfies Doc
