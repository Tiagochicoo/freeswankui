import type { Doc } from "../doc-types"

export default {
  usage: `import { Badge } from "@/components/swank/badge"

<Badge tone="green">Paid</Badge>
<Badge appearance="outline" tone="blue" dot="live">Running</Badge>`,
  examples: [
    { file: "tones", title: "Tint", description: "Fills the badge with its tone. Use it when the status should stand out in a list." },
    { file: "outline", title: "Outline", description: "A hairline badge with a dot in its tone. Quieter, for tables where every row has one." },
    { file: "live", title: "Live and icons", description: "A pulsing dot shows that something is happening now. An icon replaces the dot." },
    { file: "jobs", title: "In a list", description: "Mix dots, icons and plain tints so the rows that need you stand out." },
  ],
  api: [
    {
      component: "Badge",
      props: [
        {
          name: "tone",
          type: `"gray" | "blue" | "green" | "amber" | "red" | "violet"`,
          default: `"gray"`,
          description: "The color of the fill, or of the dot when outlined.",
        },
        { name: "appearance", type: `"tint" | "outline"`, default: `"tint"`, description: "A filled badge, or a hairline badge with a dot." },
        { name: "dot", type: `boolean | "live"`, description: `A dot in the badge's tone. It pulses when "live". On by default when outlined.` },
        { name: "icon", type: "React.ReactNode", description: "Replaces the dot." },
        { name: "...props", type: `React.ComponentProps<"span">`, description: "Everything a span takes." },
      ],
    },
    {
      component: "CountBadge",
      props: [
        { name: "count", type: "number", description: "The number to show. Nothing shows at 0." },
        { name: "max", type: "number", default: "99", description: "Higher counts show as 99+." },
        { name: "label", type: "string", description: "Says what is counted, for screen readers." },
      ],
    },
  ],
} satisfies Doc
