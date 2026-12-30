import type { Doc } from "../doc-types"

export default {
  usage: `import { ConversationList } from "@/components/swank/conversation-list"

<ConversationList items={items} onSelect={onSelect} />`,
  api: [
    {
      component: "ConversationList",
      props: [
        { name: "items", type: "Conversation[]", description: "The rows to show, in order." },
        { name: "selected", type: "string", description: "The selected item." },
        { name: "onSelect", type: "(id: string) => void", description: "Called with the item the person picks." },
        { name: "empty", type: "React.ReactNode", default: '"No conversations"', description: "Shown when the list is empty." },
      ],
    },
  ],
} satisfies Doc
