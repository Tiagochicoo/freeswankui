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
        { name: "tabs", type: "string[]", description: "Tab titles. The first one is active." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
