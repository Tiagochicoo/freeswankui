import type { Doc } from "../doc-types"

export default {
  usage: `import { PermissionRequest } from "@/components/swank/permission-request"

<PermissionRequest agent={agent} why={why} />`,
  api: [
    {
      component: "PermissionRequest",
      props: [
        { name: "agent", type: "string", description: "Required." },
        { name: "why", type: "string", description: 'The right, such as "Read your calendar".' },
        { name: "wont", type: "string[]", description: "Plain lines on what will happen." },
        { name: "icon", type: "React.ReactNode", description: "An icon shown before the text." },
        { name: "onAnswer", type: "(length: PermissionLength | undefined) => void", description: "" },
      ],
    },
  ],
} satisfies Doc
