import type { Doc } from "../doc-types"

export default {
  usage: `import { SelfWritingEmail } from "@/components/swank/self-writing-email"

<SelfWritingEmail contacts={contacts} subject={subject} onSend={onSend} />`,
  api: [
    {
      component: "SelfWritingEmail",
      props: [
        { name: "contacts", type: "MailContact[]", description: "Required." },
        { name: "defaultTo", type: "string[]", description: "" },
        { name: "subject", type: "string", description: "Required." },
        { name: "onSend", type: "(mail: { to: string[]; subject: string; body: string }) => void", description: "Sample values for the preview." },
      ],
    },
  ],
} satisfies Doc
