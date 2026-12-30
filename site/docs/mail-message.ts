import type { Doc } from "../doc-types"

export default {
  usage: `import { MailMessage } from "@/components/swank/mail-message"

<MailMessage from={from} address={address} at={at} body={body} />`,
  api: [
    {
      component: "MailMessage",
      props: [
        { name: "from", type: "string", description: "Required." },
        { name: "address", type: "string", description: "Required." },
        { name: "cc", type: "string[]", description: "" },
        { name: "at", type: "string", description: "Required." },
        { name: "body", type: "string", description: 'Paragraphs are split by empty lines. Lines that start with "- " become a list.' },
        { name: "files", type: "MailFile[]", description: "The files to show." },
        { name: "starred", type: "boolean", description: "" },
        { name: "onStar", type: "() => void", description: "" },
        { name: "onReply", type: '(kind: "reply" | "all" | "forward") => void', description: "" },
        { name: "folded", type: "boolean", description: "Shows one line until the person opens it." },
      ],
    },
  ],
} satisfies Doc
