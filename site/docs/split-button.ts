import type { Doc } from "../doc-types"

export default {
  usage: `import { SplitButton } from "@/components/swank/split-button"

<SplitButton
  variant="primary"
  onClick={send}
  items={[
    { label: "Send in the morning", icon: <CalendarClock />, onSelect: schedule },
    { label: "Save for later", icon: <Save />, onSelect: save },
  ]}
>
  Send
</SplitButton>`,
  when: "One action that most people want, and a few close relatives of it. If no action stands out, use a Dropdown Menu.",
  api: [
    {
      component: "SplitButton",
      props: [
        { name: "onClick", type: `() => void`, description: "The main action." },
        { name: "items", type: `MenuItem[]`, description: "The other actions. They take everything a Dropdown Menu item takes." },
        { name: "menuLabel", type: `string`, default: `"More options"`, description: "Names the arrow button and the menu for screen readers." },
        { name: "variant", type: `"primary" | "outline" | "secondary" | "ghost" | "danger"`, default: `"outline"`, description: "The look of both halves." },
        { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "The size of both halves." },
        { name: "loading", type: `boolean`, default: `false`, description: "Shows a spinner and blocks both halves." },
        { name: "className", type: `string`, description: "Extra classes for the group." },
        { name: "...props", type: `SwankButtonProps`, description: "Everything else goes to the main button." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Run the main action, or open the menu from the arrow." },
    { keys: "Arrow Down", action: "Opens the menu from the arrow." },
    { keys: "Escape", action: "Closes the menu." },
  ],
} satisfies Doc
