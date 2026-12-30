import type { Doc } from "../doc-types"

export default {
  when: "One choice out of two to five that is always set, such as Day, Week or Month, and that changes what is shown right away. It is a radio group, so the arrow keys change the choice. If several can be on, or none, use Toggle Group. If each choice opens its own page, use Underline Tabs. For more than five, use Menu Select.",
  usage: `import { SegmentedControl } from "@/components/swank/segmented-control"

const [view, setView] = React.useState("Week")

<SegmentedControl label="View" options={["Day", "Week", "Month"]} value={view} onValueChange={setView} />`,
  examples: [
    { file: "icons", title: "Icons and counts", description: "An option can carry any label." },
  ],
  api: [
    {
      component: "SegmentedControl",
      props: [
        { name: "label", type: "string", description: "Names the group for screen readers." },
        { name: "options", type: "(T | { value: T; label: React.ReactNode })[]", description: "Plain strings, or objects when the label differs from the value or the option is disabled." },
        { name: "value", type: "T", description: "The chosen option." },
        { name: "onValueChange", type: "(value: T) => void", description: "Runs when the choice changes." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves to the chosen option." },
    { keys: "Arrow keys", action: "Choose the next or previous option." },
  ],
} satisfies Doc
