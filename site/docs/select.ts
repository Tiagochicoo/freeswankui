import type { Doc } from "../doc-types"

export default {
  usage: `import { Select } from "@/components/swank/select"

<Select
  label="Who can see this"
  value={value}
  onValueChange={setValue}
  options={[
    { value: "me", label: "Only you", description: "Private draft" },
    { value: "team", label: "Your team" },
  ]}
/>`,
  api: [
    {
      component: "Select",
      props: [
        { name: "label", type: "string", description: "Names the control. It is shown above it." },
        { name: "options", type: "{ value: string; label: string; description?: string; icon?: React.ReactNode; disabled?: boolean }[]", description: "The choices, with an optional icon and second line." },
        { name: "value", type: "string", description: "The chosen option." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new choice." },
        { name: "placeholder", type: "string", default: `"Choose one"`, description: "Shown while nothing is chosen." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "Replaces the hint and marks the field as wrong." },
        { name: "required", type: "boolean", description: "Adds the star to the label." },
        { name: "disabled", type: "boolean", description: "Turns the control off." },
        { name: "name", type: "string", description: "Adds a hidden input, so a plain form sends the value." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow Down, Arrow Up", action: "Open the list, then move through it." },
    { keys: "Home, End", action: "Go to the first or last option." },
    { keys: "A to Z", action: "Jump to the option that starts with what you type." },
    { keys: "Enter, Space", action: "Choose the option." },
    { keys: "Escape", action: "Closes the list and goes back to the control." },
  ],
} satisfies Doc
