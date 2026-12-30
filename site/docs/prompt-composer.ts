import type { Doc } from "../doc-types"

export default {
  usage: `import { PromptComposer } from "@/components/swank/prompt-composer"

<PromptComposer placeholder="Ask for anything" onSend={(text) => console.log(text)} />`,
  examples: [
    { file: "attachments", title: "Attachments", description: "Files on their way, ready and failed. Drop or paste more of them." },
    { file: "busy", title: "Busy", description: "The send button becomes a stop button while an answer is on its way." },
  ],
  api: [
    {
      component: "PromptComposer",
      props: [
        { name: "onSend", type: "(text: string) => void", description: "Runs with the trimmed text, then clears the box." },
        { name: "value", type: "string", description: "The text. Pass it with onValueChange to control it yourself." },
        { name: "onValueChange", type: "(text: string) => void", description: "Runs on every change." },
        { name: "defaultValue", type: "string", description: "The text to start with." },
        { name: "busy", type: "boolean", default: "false", description: "Blocks sending. With onStop, the send button becomes a stop button." },
        { name: "onStop", type: "() => void", description: "Runs when the stop button is pressed." },
        { name: "onFiles", type: "(files: File[]) => void", description: "Takes files that are dropped on the box or pasted into it." },
        { name: "allowEmpty", type: "boolean", default: "false", description: "Lets people send without text, for when there is a file." },
        { name: "disabled", type: "boolean", default: "false", description: "Turns the box off." },
        { name: "placeholder", type: "string", default: `"Send a message"`, description: "Also names the box for screen readers." },
        { name: "rows", type: "number", default: "1", description: "Rows to start with. The box grows with its text." },
        { name: "tools", type: "React.ReactNode", description: "Buttons on the left of the bottom row." },
        { name: "trailing", type: "React.ReactNode", description: "Sits before the send button, such as a model picker." },
        { name: "attachments", type: "React.ReactNode", description: "Shown above the text. ComposerFile fits here." },
        { name: "footer", type: "React.ReactNode", description: "A quiet tray under the box." },
        { name: "...props", type: `React.ComponentProps<"form">`, description: "Everything a form takes." },
      ],
    },
    {
      component: "ComposerFile",
      props: [
        { name: "name", type: "string", description: "The name of the file." },
        { name: "detail", type: "string", description: "A second line, such as the size. fileSize(bytes) writes it for you." },
        { name: "image", type: "string", description: "The address of a picture to show instead of the icon." },
        { name: "icon", type: "React.ReactNode", description: "Replaces the file icon." },
        { name: "loading", type: "boolean", default: "false", description: "Shows a spinner while the file is on its way." },
        { name: "failed", type: "boolean", default: "false", description: "Shows the detail as a problem." },
        { name: "onRemove", type: "() => void", description: "Adds a remove button." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Sends the message." },
    { keys: "Shift + Enter", action: "Adds a line." },
  ],
} satisfies Doc
