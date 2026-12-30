import type { Doc } from "../doc-types"

export default {
  usage: `import { RequestSorter } from "@/components/swank/request-sorter"

<RequestSorter
  request="Where is my order?"
  targets={[
    { id: "1", name: "Finch", job: "Orders and parcels", sure: 0.94 },
    { id: "2", name: "Penny", job: "Payments", sure: 0.12 },
    { id: "3", name: "Mina Okoye", job: "Anything unclear", sure: 0, person: true },
  ]}
/>`,
  api: [
    {
      component: "RequestSorter",
      props: [
        { name: "request", type: "string", description: "What came in." },
        { name: "targets", type: "RouteTarget[]", description: "Who can take it. The one with the highest score gets it." },
        { name: "threshold", type: "number", default: "0.6", description: "When no agent is at least this sure, the person takes it." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "RouteTarget",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "name", type: "string", description: "The name of the agent or the person." },
        { name: "job", type: "string", description: "What they are good at." },
        { name: "sure", type: "number", description: "0 to 1 for the current request." },
        { name: "person", type: "boolean", description: "Takes whatever no agent is sure about. Optional." },
      ],
    },
  ],
} satisfies Doc
