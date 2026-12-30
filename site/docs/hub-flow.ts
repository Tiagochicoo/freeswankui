import type { Doc } from "../doc-types"

export default {
  usage: `import { HubFlow } from "@/components/swank/hub-flow"

<HubFlow center={<Bot />} left={[{ label: "Mail", icon: <Mail /> }]} right={[{ label: "Calendar", icon: <Calendar /> }]} />`,
  api: [
    {
      component: "HubFlow",
      props: [
        { name: "center", type: "React.ReactNode", description: "What sits in the middle." },
        { name: "left", type: "{ label: string; icon: React.ReactNode }[]", description: "Where the pulses come from." },
        { name: "right", type: "{ label: string; icon: React.ReactNode }[]", description: "Where they go." },
        { name: "color", type: "string", default: "\"#6366f1\"", description: "The color of the pulses." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
