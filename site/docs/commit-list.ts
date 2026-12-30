import type { Doc } from "../doc-types"

export default {
  usage: `import { CommitList } from "@/components/swank/commit-list"

<CommitList
  commits={[
    {
      id: "a41f9c2",
      message: "Add gift cards to the shop",
      kind: "Feature",
      author: "Ana Beck",
      when: "4m",
      added: 212,
      removed: 18,
      files: ["shop/gift-card.tsx", "shop/cart.tsx"],
    },
  ]}
/>`,
  api: [
    {
      component: "CommitList",
      props: [
        { name: "commits", type: "TrailCommit[]", description: "The commits, newest first." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "TrailCommit",
      props: [
        { name: "id", type: "string", description: "The short hash." },
        { name: "message", type: "string", description: "The first line of the commit message." },
        { name: "kind", type: `"Feature" | "Fix" | "Docs" | "Cleanup" | "Merge"`, description: "Decides the label and its color." },
        { name: "author", type: "string", description: "Who wrote it." },
        { name: "when", type: "string", description: `How long ago, such as "4m".` },
        { name: "added", type: "number", description: "Lines added." },
        { name: "removed", type: "number", description: "Lines removed." },
        { name: "files", type: "string[]", description: "The files it changed, shown when the row is open." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Folds or unfolds the commit in focus." },
  ],
} satisfies Doc
