import type { Doc } from "../doc-types"

export default {
  usage: `import { MailMessage } from "@/components/swank/mail-message"

<MailMessage from={from} address={address} at={at} body={body} />`,
  api: [
    {
      component: "MailMessage",
      props: [
        { name: "from", type: "string", description: "Name of the sender." },
        { name: "address", type: "string", description: "Email address of the sender." },
        { name: "cc", type: "string[]", description: "Who else got it." },
        { name: "at", type: "string", description: "When it was sent." },
        { name: "body", type: "string", description: 'Paragraphs are split by empty lines. Lines that start with "- " become a list.' },
        { name: "files", type: "MailFile[]", description: "The files to show." },
        { name: "starred", type: "boolean", description: "Fills the star." },
        { name: "onStar", type: "() => void", description: "Runs when the star is pressed." },
        { name: "onReply", type: '(kind: "reply" | "all" | "forward") => void', description: "Runs with the kind of answer that was picked." },
        { name: "folded", type: "boolean", description: "Shows one line until the person opens it." },
      ],
    },
  ],
} satisfies Doc
