import type { Doc } from "../doc-types"

export default {
  usage: `import { StickyNote } from "@/components/swank/sticky-note"

<StickyNote text={text} />`,
  api: [
    {
      component: "StickyNote",
      props: [
        { name: "text", type: "string", description: "Required." },
        { name: "onTextChange", type: "(text: string) => void", description: "Leave out for a note that can't be changed." },
        { name: "color", type: "NoteColor", default: '"yellow"', description: "" },
        { name: "author", type: "string", description: "" },
        { name: "footer", type: "React.ReactNode", description: "Shown in the bottom corner, such as votes or a reaction." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Write in the note" },
    { keys: "Escape", action: "Stop writing" },
    { keys: "Arrow keys", action: "Move the note" },
  ],
} satisfies Doc
