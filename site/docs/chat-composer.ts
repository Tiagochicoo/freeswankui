import type { Doc } from "../doc-types"

export default {
  usage: `import { ChatComposer } from "@/components/swank/chat-composer"

<ChatComposer
  models={models}
  apps={apps}
  onAppChange={(name, on) => toggle(name, on)}
  onSend={({ text, model, files }) => send(text, model, files)}
/>`,
  api: [
    {
      component: "ChatComposer",
      props: [
        { name: "models", type: "ChatModel[]", description: "The models to pick from. The first one is picked at the start." },
        { name: "apps", type: "{ name: string; icon: React.ReactNode; on: boolean }[]", description: "The apps in the menu, and which ones are on." },
        { name: "onAppChange", type: "(name: string, on: boolean) => void", description: "Runs when an app is turned on or off." },
        { name: "onSend", type: "(message: ChatComposerMessage) => void", description: "Gets the text, model, effort, when to ask, files and seconds of voice." },
        { name: "onRecord", type: `(state: "start" | "keep" | "discard") => void`, description: "Runs as a recording starts, is kept or is thrown away. Record the sound here." },
        { name: "defaultFiles", type: "File[]", description: "Files to start with." },
        { name: "modes", type: "string[]", default: `["Ask first", "Act alone", "Only read"]`, description: "What the menu about asking offers." },
        { name: "busy", type: "boolean", default: "false", description: "Shows the stop button while an answer is on its way." },
        { name: "onStop", type: "() => void", description: "Runs when the stop button is pressed." },
        { name: "placeholder", type: "string", default: `"Ask for anything"`, description: "Also names the box for screen readers." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Sends the message." },
    { keys: "Shift + Enter", action: "Adds a line." },
  ],
} satisfies Doc
