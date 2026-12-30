import type { Doc } from "../doc-types"

export default {
  usage: `import { InboxDispatcher } from "@/components/swank/inbox-dispatcher"

<InboxDispatcher
  dispatcher="Baton"
  waiting={12}
  item={{ id: "1", from: "Julia Stone", text: "Where is my apron?", kind: "mail" }}
  team="orders"
  teams={[
    { id: "orders", label: "Orders", count: 41 },
    { id: "you", label: "You", count: 2, you: true },
  ]}
/>`,
  api: [
    {
      component: "InboxDispatcher",
      props: [
        { name: "dispatcher", type: "string", description: "The agent that sorts the messages." },
        { name: "item", type: "IncomingItem", description: "The message being sorted now." },
        { name: "team", type: "string", description: "Id of the team it goes to. Leave it out while the agent is reading." },
        { name: "teams", type: "{ id: string; label: string; count: number; you?: boolean }[]", description: "Where messages can go, with how many each one has. you marks the box for unclear cases." },
        { name: "waiting", type: "number", description: "Messages that are still in line." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "IncomingItem",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "from", type: "string", description: "Who sent it." },
        { name: "text", type: "string", description: "What it says, on one line." },
        { name: "kind", type: `"mail" | "chat" | "call"`, description: "How it came in, which decides the icon." },
      ],
    },
  ],
} satisfies Doc
