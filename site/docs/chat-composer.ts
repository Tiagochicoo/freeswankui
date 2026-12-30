import type { Doc } from "../doc-types"

export default {
  usage: `import { ChatComposer } from "@/components/swank/chat-composer"

<ChatComposer models={models} apps={apps} onAppChange={onAppChange} onSend={onSend} />`,
  api: [
    {
      component: "ChatComposer",
      props: [
        { name: "models", type: "ChatModel[]", description: "The models to show." },
        { name: "apps", type: "ComposerApp[]", description: "Required." },
        { name: "onAppChange", type: "(name: string, on: boolean) => void", description: "Required." },
        {
          name: "onSend",
          type: "(message: { text: string; model: string; asks: string }) => void",
          description: "Called with the text the person sends.",
        },
        { name: "busy", type: "boolean", description: "" },
        { name: "onStop", type: "() => void", description: "" },
      ],
    },
  ],
} satisfies Doc
