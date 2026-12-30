import type { Doc } from "../doc-types"

export default {
  when: "Use it for many small jobs of the same kind. For a handful, use the job list.",
  usage: `import { JobCells } from "@/components/swank/job-cells"

<JobCells
  title="Tagging the photo archive"
  jobs={[
    { id: "1", label: "Album 1960, box 1", state: "done" },
    { id: "2", label: "Album 1960, box 2", state: "failed", note: "The scan is too dark" },
  ]}
  onRetry={(ids) => retry(ids)}
/>`,
  api: [
    {
      component: "JobCells",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "jobs", type: "FanJob[]", description: "Every job as one cell. Hundreds are fine." },
        { name: "onRetry", type: "(ids: string[]) => void", description: "Runs with the ids to try again: one from its own button, or all failed ones at once." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "FanJob",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "label", type: "string", description: "What the job is called." },
        { name: "state", type: `"waiting" | "running" | "done" | "failed"`, description: "Decides the color of the cell." },
        { name: "note", type: "string", description: "Why it failed, shown when the cell is selected. Optional." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Selects the cell in focus." },
  ],
} satisfies Doc
