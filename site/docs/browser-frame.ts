import type { Doc } from "../doc-types"

export default {
  usage: `import { BrowserFrame } from "@/components/swank/browser-frame"

<BrowserFrame url="example.com" tabs={["Dashboard"]}>
  <img src="/screenshot.png" alt="The dashboard" />
</BrowserFrame>`,
  api: [
    {
      component: "BrowserFrame",
      props: [
        { name: "url", type: "string", description: "Shown in the address bar." },
        { name: "tabs", type: "(string | { title: string; icon?: React.ReactNode })[]", description: "Tab titles, with an optional icon." },
        { name: "active", type: "number", default: "0", description: "Index of the tab in front." },
        { name: "onActiveChange", type: "(index: number) => void", description: "Makes the tabs work. Without it the window is only decoration." },
        { name: "loading", type: "boolean", default: "false", description: "Shows a progress line under the address." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
