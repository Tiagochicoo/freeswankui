import type { Doc } from "../doc-types"

export default {
  usage: `import { Slider } from "@/components/swank/slider"

<Slider label="Opacity" value={value} onValueChange={setValue} format={(value) => \`\${value}%\`} />`,
  api: [
    {
      component: "Slider",
      props: [
        { name: "label", type: "string", description: "Shown before the track." },
        { name: "value", type: "number", description: "The current value." },
        { name: "onValueChange", type: "(value: number) => void", description: "Called while it moves." },
        { name: "min", type: "number", default: "0", description: "The lowest value." },
        { name: "max", type: "number", default: "100", description: "The highest value." },
        { name: "step", type: "number", default: "1", description: "How far one step goes." },
        { name: "format", type: "(value: number) => string", description: "How the value reads, on screen and to screen readers." },
        { name: "...props", type: `React.ComponentProps<"input">`, description: "Everything else a range input takes, such as name and disabled." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow keys", action: "Move by one step." },
    { keys: "Page Up, Page Down", action: "Move by a larger step." },
    { keys: "Home, End", action: "Go to the lowest or highest value." },
  ],
} satisfies Doc
