import type { Doc } from "../doc-types"

export default {
  usage: `import { PromptEditor } from "@/components/swank/prompt-editor"

<PromptEditor label={label} value={value} onValueChange={onValueChange} variables={variables} />`,
  api: [
    {
      component: "PromptEditor",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "string", description: "The current value." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new value." },
        { name: "variables", type: "string[]", description: 'Names without the @, such as "order.item".' },
        { name: "max", type: "number", default: "2000", description: "The highest allowed value." },
        { name: "tools", type: "React.ReactNode", description: "More buttons for the bottom row." },
      ],
    },
  ],
} satisfies Doc
