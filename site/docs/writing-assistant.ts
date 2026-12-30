import type { Doc } from "../doc-types"

export default {
  usage: `import { WritingAssistant } from "@/components/swank/writing-assistant"

<WritingAssistant title="What are we writing?" suggestions={["Thank a customer"]} onAsk={(text) => askModel(text)} />`,
  api: [
    {
      component: "WritingAssistant",
      props: [
        { name: "title", type: "string", description: "The heading, and the name for screen readers." },
        { name: "suggestions", type: "string[]", description: "Buttons that send their own text." },
        { name: "onAsk", type: "(text: string) => string | Promise<string>", description: "Returns the reply. A rejected promise shows an error." },
        { name: "description", type: "string", description: "A quiet line under the title." },
        { name: "placeholder", type: "string", default: `"Tell me what to write"`, description: "The hint in the text box." },
        { name: "...props", type: `React.ComponentProps<"section">`, description: "Everything a section takes." },
      ],
    },
  ],
} satisfies Doc
