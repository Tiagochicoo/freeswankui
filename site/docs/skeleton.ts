import type { Doc } from "../doc-types"

export default {
  usage: `import { Loading } from "@/components/swank/skeleton"

<Loading loading={loading} fallback={fallback}>...</Loading>`,
  api: [
    {
      component: "Loading",
      props: [
        { name: "loading", type: "boolean", description: "Shows the skeleton while true, and the content after." },
        { name: "fallback", type: "React.ReactNode", description: "The skeleton." },
        { name: "delay", type: "number", default: "200", description: "How long to wait before the skeleton fades in, in milliseconds." },
        { name: "children", type: "React.ReactNode", description: "The content." },
      ],
    },
  ],
} satisfies Doc
