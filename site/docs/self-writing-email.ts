import type { Doc } from "../doc-types"

export default {
  usage: `import { SelfWritingEmail } from "@/components/swank/self-writing-email"

<SelfWritingEmail
  contacts={[{ name: "Julia Stone" }, { name: "Tom Reed" }]}
  defaultTo={["Julia Stone"]}
  subject="Your spring order"
  body="Hi {first name}, your order is ready."
  fields={{ "first name": "Julia" }}
  onSend={({ to, subject, body }) => send(to, subject, body)}
/>`,
  examples: [
    { file: "tones", title: "Tones, a file and undo", description: "Pass versions instead of body to offer tones. Each keeps its own edits. With undoSeconds, sending waits a moment so it can be taken back." },
  ],
  api: [
    {
      component: "SelfWritingEmail",
      props: [
        { name: "contacts", type: "{ name: string; detail?: string }[]", description: "People the email can go to." },
        { name: "defaultTo", type: "string[]", default: "[]", description: "Names already in the To line." },
        { name: "subject", type: "string", description: "The first subject. The person can change it." },
        { name: "body", type: "string", description: `The text. Put fields in braces, such as "Hi {first name}".` },
        { name: "versions", type: "Record<string, string>", description: "One body per tone, instead of body. The keys are the names on the switch." },
        { name: "fields", type: "Record<string, string>", description: "Values for the fields, used by the preview." },
        { name: "attachments", type: "{ name: string; file?: File }[]", default: "[]", description: "Files already attached. The person can remove them and add more." },
        { name: "animate", type: "boolean", default: "true", description: "Writes the text out word by word. Turn it off to show it at once." },
        { name: "undoSeconds", type: "number", default: "0", description: "Seconds the person can undo sending. onSend runs after them." },
        { name: "onSend", type: "(mail: { to, subject, body, attachments, tone }) => void", description: "Gets the email as the person left it. Fields stay in braces." },
        { name: "onDiscard", type: "() => void", description: "Adds a button to discard the draft. It can be undone." },
        { name: "...props", type: `React.ComponentProps<"section">`, description: "Everything a section takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "Esc", action: "Leaves the text while editing. The changes are kept." },
    { keys: "← →", action: "Switch between tones." },
  ],
} satisfies Doc
