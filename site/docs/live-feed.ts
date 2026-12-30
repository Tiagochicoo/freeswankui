import type { Doc } from "../doc-types"

export default {
  usage: `import { LiveFeed } from "@/components/swank/live-feed"

<LiveFeed items={events.map((event) => ({ id: event.id, content: <p>{event.text}</p> }))} />`,
  api: [
    {
      component: "LiveFeed",
      props: [
        { name: "items", type: "{ id: string | number; content: React.ReactNode }[]", description: "The rows, newest first. Rows are matched by id." },
        { name: "max", type: "number", default: "4", description: "How many rows show." },
        { name: "...props", type: "React.ComponentProps<\"ul\">", description: "Everything else a ul takes." },
      ],
    },
  ],
} satisfies Doc
