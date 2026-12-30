import type { Doc } from "../doc-types"

export default {
  usage: `import { ThemeToggle } from "@/components/swank/theme-toggle"

<ThemeToggle />
<ThemeToggle appearance="switch" />`,
  api: [
    {
      component: "ThemeToggle",
      props: [
        { name: "appearance", type: `"button" | "switch"`, default: `"button"`, description: "One icon, or both with the current one raised." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Switches the theme." },
  ],
} satisfies Doc
