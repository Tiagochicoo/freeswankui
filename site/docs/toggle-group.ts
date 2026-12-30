import type { Doc } from "../doc-types"

export default {
  when: "Settings that go on and off by themselves, such as bold and italic, or filters where any number can be chosen. Each button is pressed or not, and the arrow keys only move between them. If exactly one choice is always set, use Segmented Control: the keyboard and screen readers treat it as one question with one answer. For a single setting with a label, use Switch.",
  usage: `import { ToggleGroup } from "@/components/swank/toggle-group"

const [style, setStyle] = React.useState(["bold"])

<ToggleGroup
  label="Text style"
  multiple
  value={style}
  onValueChange={setStyle}
  options={[
    { value: "bold", label: "Bold", icon: <Bold /> },
    { value: "italic", label: "Italic", icon: <Italic /> },
  ]}
/>`,
  examples: [
    { file: "filters", title: "Filters", description: "Chips that narrow down a list. Nothing chosen means everything is shown." },
  ],
  api: [
    {
      component: "ToggleGroup",
      props: [
        { name: "label", type: `string`, description: "Names the group for screen readers." },
        { name: "options", type: `{ value: string; label: string; icon?: React.ReactNode; disabled?: boolean }[]`, description: "The buttons. With an icon, the label becomes the name and the tooltip." },
        { name: "value", type: `string[]`, description: "The values that are on." },
        { name: "onValueChange", type: `(value: string[]) => void`, description: "Called with every value that is on." },
        { name: "multiple", type: `boolean`, default: `false`, description: "Allows several at once. Without it, a press turns the others off." },
        { name: "required", type: `boolean`, default: `false`, description: "Keeps at least one on." },
        { name: "appearance", type: `"tray" | "chips"`, default: `"tray"`, description: "A tray joins the buttons, chips keep them apart." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves into the group, and out of it." },
    { keys: "Left, Right", action: "Move between the buttons." },
    { keys: "Home, End", action: "Go to the first or the last button." },
    { keys: "Space, Enter", action: "Turn the button on or off." },
  ],
} satisfies Doc
