import type { Doc } from "../doc-types"

export default {
  usage: `import { StepPalette } from "@/components/swank/step-palette"

<StepPalette groups={groups} onAdd={onAdd} />`,
  api: [
    {
      component: "StepPalette",
      props: [
        { name: "title", type: "string", default: '"Steps"', description: "The heading." },
        { name: "groups", type: "{ label: string; steps: PaletteStep[] }[]", description: "The groups, in order." },
        { name: "onAdd", type: "(step: PaletteStep) => void", description: "Called with what was added." },
      ],
    },
  ],
} satisfies Doc
