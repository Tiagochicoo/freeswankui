import type { Doc } from "../doc-types"

export default {
  usage: `import { DeliveryMap } from "@/components/swank/delivery-map"

<DeliveryMap
  agents={[{ name: "Finch", working: true }, { name: "Nib" }]}
  projects={[
    { id: "a", name: "Spring menu", results: [{ id: "r1", label: "Send to the printer", asks: true }] },
  ]}
  links={[
    { agent: "Finch", project: "a" },
    { agent: "Nib", project: "a" },
  ]}
  onSignOff={(id) => approve(id)}
/>`,
  api: [
    {
      component: "DeliveryMap",
      props: [
        { name: "agents", type: "{ name: string; working?: boolean }[]", description: "Who is working. A working agent moves." },
        { name: "projects", type: "BoardProject[]", description: "What they work on, each with its results. A result that asks waits for approval." },
        { name: "links", type: "BoardLink[]", description: "Which agent works on which project." },
        { name: "onSignOff", type: "(id: string) => void", description: "Runs with the id of the result that was approved." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "BoardLink",
      props: [
        { name: "agent", type: "string", description: "The name of the agent." },
        { name: "project", type: "string", description: "The id of the project." },
      ],
    },
    {
      component: "BoardProject",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "name", type: "string", description: "What the project is called." },
        { name: "results", type: "{ id: string; label: string; asks?: boolean }[]", description: "What came out of it: { id, label, asks? }." },
      ],
    },
  ],
} satisfies Doc
