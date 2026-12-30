import type { Doc } from "../doc-types"

export default {
  usage: `import { RushText } from "@/components/swank/rush-text"

<RushText value={count} />`,
  api: [
    {
      component: "RushText",
      props: [
        { name: "value", type: "string | number", description: "What to show. Change it and the new value rushes in." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
