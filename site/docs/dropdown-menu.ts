import type { Doc } from "../doc-types"

export default {
  usage: `import { DropdownMenu } from "@/components/swank/dropdown-menu"

<DropdownMenu
  label="Project actions"
  trigger="Actions"
  items={[
    { label: "Rename", keys: "r", onSelect: rename },
    { label: "Move to", items: [{ label: "Archive" }, { label: "Internal" }] },
    "separator",
    { label: "Delete", danger: true, onSelect: remove },
  ]}
/>`,
  api: [
    {
      component: "DropdownMenu",
      props: [
        { name: "label", type: "string", description: "Names the menu for screen readers." },
        { name: "items", type: "MenuItem[]", description: "The rows, in order. Use separator for a line." },
        { name: "trigger", type: "React.ReactNode", description: "What the button shows." },
        { name: "triggerProps", type: "SwankButtonProps", description: "Props for the button, such as variant and size." },
        { name: "placement", type: "Placement", default: `"bottom-start"`, description: "The side it opens on. It flips when there is no room." },
      ],
    },
    {
      component: "MenuItem",
      props: [
        { name: "label", type: "string", description: "The text of the row." },
        { name: "icon", type: "React.ReactNode", description: "Sits before the text." },
        { name: "keys", type: "string", description: "A shortcut to show, such as mod+c. It is not bound for you." },
        { name: "onSelect", type: "() => void", description: "Runs when the row is chosen." },
        { name: "checked", type: "boolean", description: "Set to true or false to show the row as a checkbox." },
        { name: "danger", type: "boolean", description: "Colors the row red." },
        { name: "disabled", type: "boolean", description: "Dims the row and skips it." },
        { name: "items", type: "MenuItem[]", description: "Rows for a submenu." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space, Arrow Down", action: "Open the menu." },
    { keys: "Arrow Down, Arrow Up", action: "Move through the rows." },
    { keys: "Arrow Right, Arrow Left", action: "Open or close a submenu." },
    { keys: "Home, End", action: "Go to the first or last row." },
    { keys: "A to Z", action: "Jump to the row that starts with what you type." },
    { keys: "Escape", action: "Closes the menu and goes back to the button." },
  ],
} satisfies Doc
