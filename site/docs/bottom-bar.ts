import type { Doc } from "../doc-types"

export default {
  usage: `import { BottomBar } from "@/components/swank/bottom-bar"

<BottomBar label={label} items={items} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "BottomBar",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "items", type: "BottomBarItem[]", description: "Three to five tabs." },
        { name: "value", type: "string", description: "The current value." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new value." },
        {
          name: "action",
          type: "{ label: string; icon: React.ReactNode; onPress: () => void }",
          description: "A round button in the middle for the main thing to do.",
        },
        { name: "fixed", type: "boolean", description: "Keeps the bar at the bottom of the screen, clear of the home indicator." },
      ],
    },
  ],
} satisfies Doc
