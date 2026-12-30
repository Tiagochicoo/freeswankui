import type { Doc } from "../doc-types"

export default {
  usage: `import { LinkGraph } from "@/components/swank/link-graph"

<LinkGraph
  label="Backlinks"
  nodes={[
    { id: "home", label: "fernway.example", weight: 2 },
    { id: "docs", label: "/docs", detail: "412 visits" },
  ]}
  links={[["home", "docs"]]}
/>`,
  api: [
    {
      component: "LinkGraph",
      props: [
        { name: "label", type: "string", description: "Names the graph for screen readers." },
        {
          name: "nodes",
          type: "{ id: string; label: string; weight?: number; color?: string; detail?: string }[]",
          description:
            "The dots. A weight of 1 is the normal size, and the detail shows in the readout. Keep the list the same between renders, or the graph is laid out again.",
        },
        { name: "links", type: "[string, string][]", description: "Pairs of node ids." },
        { name: "selected", type: "string", description: "Id of the node that stays in focus." },
        { name: "onSelect", type: "(id: string) => void", description: "Called when someone presses a dot." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes. Set the shape with an aspect class." },
      ],
    },
  ],
  keyboard: [
    { keys: "← → ↑ ↓", action: "Goes to the nearest dot in that direction." },
    { keys: "Enter", action: "Selects the dot." },
  ],
} satisfies Doc
