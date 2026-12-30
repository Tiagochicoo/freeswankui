import type { Doc } from "../doc-types"

export default {
  usage: `import { RunFileBrowser } from "@/components/swank/run-file-browser"

<RunFileBrowser
  folders={[
    {
      agent: "Finch",
      files: [{ id: "1", name: "search.web", icon: <Search />, sent: "flour mills", got: "9 mills found" }],
    },
  ]}
/>`,
  api: [
    {
      component: "RunFileBrowser",
      props: [
        { name: "folders", type: "{ agent: string; files: FinderFile[] }[]", description: "One folder for each agent. A file holds what was sent and what came back. failed adds a red dot, icon is drawn on the sheet." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
} satisfies Doc
