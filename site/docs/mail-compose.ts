import type { Doc } from "../doc-types"

export default {
  usage: `import { MailCompose } from "@/components/swank/mail-compose"

<MailCompose contacts={contacts} subject={subject} onSend={onSend} />`,
  api: [
    {
      component: "MailCompose",
      props: [
        { name: "contacts", type: "MailContact[]", description: "Required." },
        { name: "defaultTo", type: "string[]", description: "" },
        { name: "subject", type: "string", description: "Required." },
        { name: "onSend", type: "(mail: { to: string[]; subject: string; body: string }) => void", description: "Sample values for the preview." },
      ],
    },
  ],
} satisfies Doc
