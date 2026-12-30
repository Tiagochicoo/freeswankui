import type { Doc } from "../doc-types"

export default {
  usage: `import { ActionLink } from "@/components/swank/action-link"

<ActionLink href="/plans" arrow>See the plans</ActionLink>`,
  when: "Links on a marketing page that should look as important as a button. Inside an app, or when a press does something instead of going somewhere, use Button.",
  api: [
    {
      component: "ActionLink",
      props: [
        { name: "tone", type: `"solid" | "outline" | "plain"`, default: `"solid"`, description: "Filled for the main one, an outline for the second, plain for the rest." },
        { name: "arrow", type: `boolean`, default: `false`, description: "An arrow at the end that moves forward on hover." },
        { name: "size", type: `"md" | "lg"`, default: `"md"`, description: "40px or 48px high." },
        { name: "...props", type: `React.ComponentProps<"a">`, description: "Everything a link takes." },
      ],
    },
  ],
} satisfies Doc
