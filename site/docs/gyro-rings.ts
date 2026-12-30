import type { Doc } from "../doc-types"

export default {
  usage: `import { GyroRings } from "@/components/swank/gyro-rings"

<GyroRings />`,
  api: [
    {
      component: "GyroRings",
      props: [
        { name: "rings", type: "number", default: "5", description: "How many rings." },
        { name: "size", type: "number", default: "220", description: "The width in pixels." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
