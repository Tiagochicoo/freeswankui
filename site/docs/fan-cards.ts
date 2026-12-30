import type { Doc } from "../doc-types"

export default {
  usage: `import { FanCards } from "@/components/swank/fan-cards"

<FanCards>
  <div className="h-44 w-32 rounded-xl border bg-card" />
  <div className="h-44 w-32 rounded-xl border bg-card" />
</FanCards>`,
  api: [
    {
      component: "FanCards",
      props: [
        { name: "children", type: "React.ReactNode", description: "One element per card, all the same size." },
        { name: "angle", type: "number", default: "11", description: "Degrees between two cards when open." },
        { name: "open", type: "boolean", default: "false", description: "Keeps it open without a pointer." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
