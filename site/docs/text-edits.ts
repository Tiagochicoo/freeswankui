import type { Doc } from "../doc-types"

export default {
  when: "Use it for a sentence or a paragraph. For whole files, use a diff of lines instead.",
  usage: `import { TextEdits } from "@/components/swank/text-edits"

<TextEdits
  parts={[
    "Our new oven ",
    { old: "will be arriving", next: "arrives", why: "Shorter and more direct" },
    " on Thursday.",
  ]}
  onDone={(text) => save(text)}
/>`,
  api: [
    {
      component: "TextEdits",
      props: [
        { name: "parts", type: "DiffPart[]", description: "The text in pieces: plain strings, and changes as { old, next, why? }. An empty old adds words, an empty next removes them." },
        { name: "onDone", type: "(text: string) => void", description: "Runs with the final text once every change is accepted or rejected." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves to the next change." },
    { keys: "Enter, Space", action: "Opens the change in focus, with its reason and the buttons to settle it." },
  ],
} satisfies Doc
