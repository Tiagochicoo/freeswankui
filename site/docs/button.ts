import type { Doc } from "../doc-types"

export default {
  usage: `import { SwankButton } from "@/components/swank/button"

<SwankButton variant="primary">Save changes</SwankButton>`,
  examples: [
    { file: "sizes", title: "Sizes", description: "Three text sizes and two square ones for icons. Give an icon button an aria-label." },
    { file: "loading", title: "Loading", description: "Shows a spinner and blocks clicks while the label stays readable. Click to try it." },
  ],
  api: [
    {
      component: "SwankButton",
      props: [
        { name: "variant", type: `"primary" | "outline" | "secondary" | "ghost" | "danger"`, default: `"outline"`, description: "How much the button stands out." },
        { name: "size", type: `"sm" | "md" | "lg" | "icon" | "icon-sm"`, default: `"md"`, description: "The height, and a square shape for icons." },
        { name: "loading", type: "boolean", default: "false", description: "Adds a spinner beside the text and ignores clicks until you turn it off." },
        { name: "...props", type: `React.ComponentProps<"button">`, description: "Everything a button takes. The type is button unless you set it." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Presses the button." },
  ],
} satisfies Doc
