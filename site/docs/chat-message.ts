import type { Doc } from "../doc-types"

export default {
  usage: `import { ChatMessage } from "@/components/swank/chat-message"

<ChatMessage from="user" copyText={question} onEdit={ask}>{question}</ChatMessage>
<ChatMessage from="assistant" name="Editor" copyText="Done.">
  <p>Done.</p>
</ChatMessage>`,
  examples: [
    { file: "rich", title: "Rich answers", description: "An answer can hold anything, such as a work log." },
  ],
  api: [
    {
      component: "ChatMessage",
      props: [
        { name: "from", type: `"user" | "assistant"`, description: "A bubble on the right, or plain text on the left." },
        { name: "children", type: "React.ReactNode", description: "The message. Plain headings, lists, tables, quotes and code get their spacing here, so output from a markdown renderer fits." },
        { name: "name", type: "string", description: "Shown above an assistant message." },
        { name: "avatar", type: "React.ReactNode", description: "Sits before the name." },
        { name: "time", type: "string", description: "A quiet time after the name, or beside the buttons of a user message." },
        { name: "attachments", type: "React.ReactNode", description: "Files that came with the message." },
        { name: "copyText", type: "string", description: "Plain text for the copy button. Leave it out to hide the button." },
        { name: "onEdit", type: "(text: string) => void", description: "Adds an edit button to a user message. Runs with the new text." },
        { name: "actions", type: "React.ReactNode", description: "Extra buttons after the copy button." },
        { name: "quiet", type: "boolean", default: "false", description: "Hides the buttons of an assistant message until it is pointed at or focused. User messages always do this." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Sends an edited message." },
    { keys: "Esc", action: "Leaves the message as it was." },
  ],
} satisfies Doc
