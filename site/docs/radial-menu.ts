import type { Doc } from "../doc-types"

export default {
  usage: `import { RadialMenu } from "@/components/swank/radial-menu"

<RadialMenu label={label} items={items}>...</RadialMenu>`,
  api: [
    {
      component: "RadialMenu",
      props: [
        { name: "label", type: "string", description: "The accessible name of the menu." },
        { name: "items", type: "RadialItem[]", description: "Three to eight work best. The first one is at the top." },
        { name: "children", type: "React.ReactNode", description: "The area that opens it." },
      ],
    },
  ],
} satisfies Doc
