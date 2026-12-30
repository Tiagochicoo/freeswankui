import type { Doc } from "../doc-types"

export default {
  usage: `import { CodeTiles } from "@/components/swank/code-tiles"

<CodeTiles
  files={[
    { path: "chart/sky.ts", lines: 840, changed: 310, agent: "Moss" },
    { path: "app/home.tsx", lines: 620, changed: 40, agent: "Fern" },
  ]}
/>`,
  api: [
    {
      component: "CodeTiles",
      props: [
        { name: "files", type: "RepoFile[]", description: "Every file. They are grouped by their first folder, and a press opens it." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "RepoFile",
      props: [
        { name: "path", type: "string", description: "The path of the file." },
        { name: "lines", type: "number", description: "How long the file is, which decides the size of its tile." },
        { name: "changed", type: "number", description: "Lines that were changed. More than 12% turns the tile amber, more than 30% red." },
        { name: "agent", type: "string", description: "Who changed it. Optional." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Opens the folder in focus." },
  ],
} satisfies Doc
