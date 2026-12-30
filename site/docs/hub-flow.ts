import type { Doc } from "../doc-types"

export default {
  usage: `import { HubFlow } from "@/components/swank/hub-flow"

<HubFlow center={<Bot />} left={[{ label: "Mail", icon: <Mail /> }]} right={[{ label: "Calendar", icon: <Calendar /> }]} />`,
  api: [
    {
      component: "HubFlow",
      props: [
        { name: "center", type: "React.ReactNode", description: "What sits in the middle." },
        { name: "left", type: "{ label: string; icon: React.ReactNode; note?: string; color?: string }[]", description: "Where the light comes from. The color fills the icon tile and tints its line." },
        { name: "right", type: "{ label: string; icon: React.ReactNode; note?: string; color?: string }[]", description: "Where it goes." },
        { name: "color", type: "string", default: "\"#6366f1\"", description: "The color of the middle tile, and of lines without their own." },
        { name: "title", type: "string", description: "A name under the middle tile." },
        { name: "labels", type: "boolean", default: "true", description: "Shows names and notes next to the icons when there is room. Screen readers always get them." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
