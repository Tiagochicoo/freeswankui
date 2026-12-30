import type { Doc } from "../doc-types"

export default {
  usage: `import { ToolHub } from "@/components/swank/tool-hub"

<ToolHub agent="Finch" tools={tools} onReplay={(tool, call) => run(tool, call)} />`,
  api: [
    {
      component: "ToolHub",
      props: [
        { name: "agent", type: "string", description: "The name in the middle." },
        { name: "tools", type: "AccessTool[]", description: "Each has an id, a label, an icon, its calls and a state: active, used, failed or unused." },
        { name: "onReplay", type: "(tool: string, call: string) => void", description: "Adds a run again button to every call." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
} satisfies Doc
