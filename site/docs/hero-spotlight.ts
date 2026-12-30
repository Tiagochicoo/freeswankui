import type { Doc } from "../doc-types"

export default {
  usage: `import { HeroSpotlight } from "@/components/swank/blocks/hero-spotlight"

<HeroSpotlight title={title} text={text} primary={primary} />`,
  api: [
    {
      component: "HeroSpotlight",
      props: [
        { name: "notice", type: "{ text: string; href: string }", description: "" },
        { name: "title", type: "React.ReactNode", description: "The heading." },
        { name: "text", type: "string", description: "Required." },
        { name: "primary", type: "{ label: string; href: string }", description: "Required." },
        { name: "secondary", type: "{ label: string; href: string }", description: "" },
      ],
    },
  ],
} satisfies Doc
