import type { Doc } from "../doc-types"

export default {
  usage: `import { MenuSelect } from "@/components/swank/menu-select"

const [range, setRange] = React.useState("This week")

<MenuSelect label="Range" options={["Today", "This week", "This month"]} value={range} onValueChange={setRange} />`,
  examples: [
    { file: "ghost", title: "Quiet, opening upward", description: "For toolbars and message boxes at the bottom of the screen." },
  ],
  api: [
    {
      component: "MenuSelect",
      props: [
        { name: "label", type: "string", description: "Names the control for screen readers." },
        { name: "options", type: "(T | { value: T; label?: string; icon?: React.ReactNode; description?: string; disabled?: boolean })[]", description: "Plain strings, or objects for icons and a second line." },
        { name: "value", type: "T", description: "The chosen option." },
        { name: "onValueChange", type: "(value: T) => void", description: "Runs when the choice changes." },
        { name: "icon", type: "React.ReactNode", description: "Shown in the button. The icon of the chosen option is used when you leave it out." },
        { name: "align", type: `"start" | "end"`, default: `"start"`, description: "The edge the list lines up with." },
        { name: "side", type: `"top" | "bottom"`, default: `"bottom"`, description: "Where the list opens." },
        { name: "variant", type: `"outline" | "ghost"`, default: `"outline"`, description: "The look of the button." },
        { name: "disabled", type: "boolean", description: "Turns the control off." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow Down, Arrow Up", action: "Open the list, then move through it." },
    { keys: "Home, End", action: "Go to the first or last option." },
    { keys: "A to Z", action: "Jump to the option that starts with what you type." },
    { keys: "Enter, Space", action: "Choose the option." },
    { keys: "Escape", action: "Closes the list." },
  ],
} satisfies Doc
