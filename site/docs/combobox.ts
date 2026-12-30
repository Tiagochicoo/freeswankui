import type { Doc } from "../doc-types"

export default {
  usage: `import { Combobox } from "@/components/swank/combobox"

<Combobox label="Reviewers" multiple options={people} value={value} onValueChange={setValue} />`,
  api: [
    {
      component: "Combobox",
      props: [
        { name: "label", type: "string", description: "Names the control. It is shown above it." },
        { name: "options", type: "{ value: string; label: string; detail?: string; group?: string }[]", description: "The choices. Keep options of one group next to each other." },
        { name: "value", type: "string[]", description: "The chosen values. A single choice is a list of one." },
        { name: "onValueChange", type: "(value: string[]) => void", description: "Called with the new list." },
        { name: "multiple", type: "boolean", description: "Allows several choices, shown as chips." },
        { name: "onCreate", type: "(text: string) => void", description: "Adds a row that creates what was typed when nothing has that name." },
        { name: "placeholder", type: "string", default: `"Search..."`, description: "Shown while the field is empty." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "Replaces the hint and marks the field as wrong." },
        { name: "disabled", type: "boolean", description: "Turns the control off." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow Down, Arrow Up", action: "Open the list, then move through it." },
    { keys: "Enter", action: "Picks the marked option, or takes it out again." },
    { keys: "Backspace", action: "Removes the last chip when the text is empty." },
    { keys: "Escape", action: "Closes the list." },
  ],
} satisfies Doc
