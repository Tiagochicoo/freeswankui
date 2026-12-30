import type { Doc } from "../doc-types"

export default {
  usage: `import { LivePanels } from "@/components/swank/live-panels"

<LivePanels
  views={[
    { id: "1", title: "Errors", value: "3 today", icon: <TriangleAlert />, tone: "red", view: <ErrorList /> },
    { id: "2", title: "Spend", value: "$4.18", icon: <Coins />, tone: "amber", view: <SpendChart /> },
  ]}
/>`,
  api: [
    {
      component: "LivePanels",
      props: [
        { name: "views", type: "StackView[]", description: "The panels, from top to bottom. The first one starts open, and only one is open at a time." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "StackView",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "What the panel shows." },
        { name: "value", type: "string", description: "The number that matters most, visible while the panel is closed." },
        { name: "icon", type: "React.ReactNode", description: "A small icon." },
        { name: "tone", type: "Tone", description: "Its color." },
        { name: "view", type: "React.ReactNode", description: "What is inside." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Opens or closes the panel in focus." },
  ],
} satisfies Doc
