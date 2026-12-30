import type { Doc } from "../doc-types"

export default {
  usage: `import { DraftReply } from "@/components/swank/draft-reply"

<DraftReply to={to} recipients={recipients} subject={subject} versions={versions} onSend={onSend} />`,
  api: [
    {
      component: "DraftReply",
      props: [
        { name: "to", type: "string", description: "Required." },
        { name: "recipients", type: "string[]", description: "People the draft can go to." },
        { name: "subject", type: "string", description: "Required." },
        { name: "versions", type: "Record<string, string>", description: "One body per tone." },
        { name: "attachment", type: "string", description: "" },
        {
          name: "onSend",
          type: "(email: { to: string; subject: string; body: string; attachment?: string }) => void",
          description: "Called with the text the person sends.",
        },
        { name: "onDiscard", type: "() => void", description: "" },
      ],
    },
  ],
} satisfies Doc
