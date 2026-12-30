import type { Doc } from "../doc-types"

export default {
  usage: `import { ScrollWindow } from "@/components/swank/scroll-window"

<ScrollWindow src="/coast.jpg" alt="The coast" className="h-[250vh]">
  <h2>We made it</h2>
</ScrollWindow>`,
  api: [
    {
      component: "ScrollWindow",
      props: [
        { name: "src", type: "string", description: "The picture." },
        { name: "alt", type: "string", description: "Describes the picture." },
        { name: "children", type: "React.ReactNode", description: "Shows on top once it is open." },
        { name: "shape", type: "\"rounded\" | \"circle\"", default: "\"rounded\"", description: "The shape of the window." },
        { name: "...props", type: "React.ComponentProps<\"section\">", description: "Everything else a section takes. Its height sets how long the opening lasts." },
      ],
    },
  ],
} satisfies Doc
