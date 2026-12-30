import type { Doc } from "../doc-types"

export default {
  usage: `import { CompareSlider } from "@/components/swank/compare-slider"

<CompareSlider before={{ src: "/raw.jpg", alt: "Raw photo" }} after={{ src: "/edit.jpg", alt: "Edited photo" }} className="h-80" />`,
  api: [
    {
      component: "CompareSlider",
      props: [
        { name: "before", type: "{ src: string; alt: string }", description: "The left side." },
        { name: "after", type: "{ src: string; alt: string }", description: "The right side." },
        { name: "defaultValue", type: "number", default: "50", description: "Where the handle starts, from 0 to 100." },
        { name: "labels", type: "[string, string]", default: "[\"Before\", \"After\"]", description: "Shown in the corners." },
        { name: "value", type: "number", description: "Where the handle is, from 0 to 100, when you keep it yourself." },
        { name: "onValueChange", type: "(value: number) => void", description: "Runs when the handle moves." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
