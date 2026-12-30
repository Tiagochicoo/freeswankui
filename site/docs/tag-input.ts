import type { Doc } from "../doc-types"

export default {
  usage: `import { TagInput } from "@/components/swank/tag-input"

<TagInput label={label} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "TagInput",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "string[]", description: "The current value." },
        { name: "onValueChange", type: "(value: string[]) => void", description: "Called with the new value." },
        { name: "validate", type: "(tag: string) => string | undefined", description: "Return a message to mark a value as wrong." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "placeholder", type: "string", description: "Shown while the field is empty." },
      ],
    },
  ],
} satisfies Doc
