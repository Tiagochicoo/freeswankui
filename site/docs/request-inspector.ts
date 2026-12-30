import type { Doc } from "../doc-types"

export default {
  usage: `import { RequestInspector } from "@/components/swank/request-inspector"

<RequestInspector
  calls={[
    {
      id: "1",
      name: "find_order",
      kind: "Tool",
      status: 200,
      start: 830,
      ms: 240,
      size: "640 B",
      request: '{ "customer": "Tom Reed" }',
      response: '{ "order": 4817 }',
    },
  ]}
/>`,
  api: [
    {
      component: "RequestInspector",
      props: [
        { name: "calls", type: "NetworkCall[]", description: "The calls, in the order they were sent. Select one to read what went out and what came back." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "NetworkCall",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "name", type: "string", description: "The name of the call." },
        { name: "kind", type: `"Model" | "Tool"`, description: "Whether a model or a tool answered." },
        { name: "status", type: "number", description: "The status code. 400 and above counts as failed." },
        { name: "start", type: "number", description: "Milliseconds since the start." },
        { name: "ms", type: "number", description: "How long it took, in milliseconds." },
        { name: "size", type: "string", description: `How large the answer was, such as "640 B".` },
        { name: "request", type: "string", description: "What was sent." },
        { name: "response", type: "string", description: "What came back." },
        { name: "tries", type: "number", description: "How often it was sent, if more than once. Optional." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Opens the call in focus." },
  ],
} satisfies Doc
