import type { Doc } from "../doc-types"

export default {
  usage: `import { Treemap } from "@/components/swank/treemap"

<Treemap
  label="Storage by folder"
  className="h-72"
  format={(value) => \`\${value} GB\`}
  items={[
    { id: "video", label: "Videos", value: 48 },
    { id: "photo", label: "Photos", value: 26, tone: "violet" },
  ]}
/>`,
  api: [
    {
      component: "Treemap",
      props: [
        { name: "label", type: "string", description: "Names the chart for screen readers." },
        {
          name: "items",
          type: "{ id: string; label: string; value: number; tone?: Tone; detail?: string }[]",
          description: "One tile per item. The detail shows in the readout.",
        },
        { name: "format", type: "(value: number) => string", description: "Turns a number into its label." },
        { name: "selected", type: "string", description: "Id of the chosen tile." },
        { name: "onSelect", type: "(id: string) => void", description: "Makes the tiles buttons." },
        { name: "renderTile", type: "(item: TreemapItem) => React.ReactNode", description: "Drawn inside a tile, under its label." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes. Set the height with a class." },
      ],
    },
  ],
} satisfies Doc
