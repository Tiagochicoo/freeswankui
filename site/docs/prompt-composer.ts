import type { Doc } from "../doc-types"

export default {
  usage: `import { PromptComposer } from "@/components/swank/prompt-composer"

<PromptComposer placeholder="Ask for anything" onSend={(text) => console.log(text)} />`,
  examples: [
    { file: "attachments", title: "Attachments", description: "Show what goes along with the message." },
    { file: "busy", title: "Busy", description: "The send button becomes a stop button while an answer is on its way." },
  ],
  api: [
    {
      component: "PromptComposer",
      props: [
        { name: "onSend", type: "(text: string) => void", description: "Runs with the trimmed text, then clears the box." },
        { name: "busy", type: "boolean", default: "false", description: "Blocks sending and shows the stop button." },
        { name: "onStop", type: "() => void", description: "Runs when the stop button is pressed." },
        { name: "placeholder", type: "string", default: `"Send a message"`, description: "Also names the box for screen readers." },
        { name: "rows", type: "number", default: "1", description: "Rows to start with. The box grows with its text." },
        { name: "tools", type: "React.ReactNode", description: "Buttons on the left of the bottom row." },
        { name: "trailing", type: "React.ReactNode", description: "Sits before the send button, such as a model picker." },
        { name: "attachments", type: "React.ReactNode", description: "Chips above the text." },
        { name: "footer", type: "React.ReactNode", description: "A quiet tray under the box." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Sends the message." },
    { keys: "Shift + Enter", action: "Adds a line." },
  ],
} satisfies Doc
