import type { Doc } from "../doc-types"

export default {
  usage: `import { ChatMessage } from "@/components/swank/chat-message"

<ChatMessage from="user">Can you shorten the intro?</ChatMessage>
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
        { name: "children", type: "React.ReactNode", description: "The message." },
        { name: "name", type: "string", description: "Shown above an assistant message." },
        { name: "avatar", type: "React.ReactNode", description: "Sits before the name." },
        { name: "copyText", type: "string", description: "Plain text for the copy button. Leave it out to hide the button." },
        { name: "actions", type: "React.ReactNode", description: "Extra buttons after the copy button." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
} satisfies Doc
