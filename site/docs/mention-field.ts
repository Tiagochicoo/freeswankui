import type { Doc } from "../doc-types"

export default {
  usage: `import { MentionField } from "@/components/swank/mention-field"

<MentionField label={label} value={value} onValueChange={onValueChange} sources={sources} />`,
  api: [
    {
      component: "MentionField",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "string", description: "The current value." },
        {
          name: "onValueChange",
          type: "(value: string, mentioned: string[]) => void",
          description: "Called with the text and the ids of everything mentioned in it.",
        },
        { name: "sources", type: "MentionSource[]", description: "The sources to list." },
        { name: "onSubmit", type: "() => void", description: "Called on Cmd or Ctrl Enter." },
        { name: "placeholder", type: "string", description: "Shown while the field is empty." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "A message that replaces the hint and marks the field as wrong." },
        { name: "disabled", type: "boolean", description: "Turns the control off." },
      ],
    },
  ],
} satisfies Doc
