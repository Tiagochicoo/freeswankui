import type { Doc } from "../doc-types"

export default {
  usage: `import { Keycaps } from "@/components/swank/keycaps"

<Keycaps text="hello" />`,
  api: [
    {
      component: "Keycaps",
      props: [
        { name: "text", type: "string", description: "One key per letter." },
        { name: "auto", type: "boolean", default: "true", description: "Types on its own." },
        { name: "listen", type: "boolean", default: "true", description: "Presses a key when the visitor types its letter." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
