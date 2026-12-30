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
        { name: "folders", type: "{ agent: string; files: FinderFile[] }[]", description: "One folder for each agent. A file holds what was sent and what came back. failed marks it in red, icon is drawn on the sheet." },
        { name: "defaultView", type: `"list" | "icons"`, default: `"list"`, description: "How the files show at first. A button in the header switches between both." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
} satisfies Doc
