import type { Doc } from "../doc-types"

export default {
  usage: `import { HeroSplit } from "@/components/swank/blocks/hero-split"

<HeroSplit title={title} text={text}>...</HeroSplit>`,
  api: [
    {
      component: "HeroSplit",
      props: [
        { name: "title", type: "React.ReactNode", description: "The heading." },
        { name: "text", type: "string", description: "Required." },
        { name: "formLabel", type: "string", default: '"Your email"', description: "" },
        { name: "action", type: "string", default: '"Join"', description: "A control on the right of the header." },
        { name: "onSubmit", type: "(email: string) => void", description: "" },
        { name: "proof", type: "{ people: string[]; stars: number; text: string }", description: "" },
        { name: "children", type: "React.ReactNode", description: "The content." },
      ],
    },
  ],
} satisfies Doc
