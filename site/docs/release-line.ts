import type { Doc } from "../doc-types"

export default {
  usage: `import { ReleaseLine } from "@/components/swank/release-line"

<ReleaseLine
  branch="release"
  changes={[
    { id: "1", title: "Faster map tiles", author: "Moss", agent: true, state: "testing", progress: 0.4 },
    { id: "2", title: "Fix the tide clock", author: "Ana Beck", state: "waiting" },
  ]}
  onRemove={(id) => remove(id)}
/>`,
  api: [
    {
      component: "ReleaseLine",
      props: [
        { name: "branch", type: "string", description: "Where the changes are going." },
        { name: "changes", type: "QueueChange[]", description: "The changes in line. The first one goes out first." },
        { name: "onRemove", type: "(id: string) => void", description: "Runs with the id of the change to take out of the line." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "QueueChange",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "What was changed." },
        { name: "author", type: "string", description: "Who made it." },
        { name: "agent", type: "boolean", description: "The author is an agent, so its face is drawn. Optional." },
        { name: "state", type: `"testing" | "passed" | "failed" | "waiting"`, description: "Where its tests stand." },
        { name: "progress", type: "number", description: "How far the tests are, 0 to 1. Optional." },
        { name: "note", type: "string", description: "A few words, such as the test that failed. Optional." },
      ],
    },
  ],
} satisfies Doc
