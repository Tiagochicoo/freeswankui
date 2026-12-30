import { ToolCallsNetwork } from "@/components/swank/tool-calls-network"

export default function Demo() {
  return (
    <ToolCallsNetwork
      className="max-w-3xl"
      calls={[
        {
          id: "1",
          name: "plan",
          kind: "Model",
          status: 200,
          start: 0,
          ms: 820,
          size: "2.1 kB",
          request: '{ "goal": "find order" }',
          response: '{ "next": "find_order" }',
        },
        {
          id: "2",
          name: "find_order",
          kind: "Tool",
          status: 200,
          start: 830,
          ms: 240,
          size: "640 B",
          request: '{ "customer": "Tom Reed" }',
          response: '{ "order": 4817, "state": "late" }',
        },
        {
          id: "3",
          name: "track_parcel",
          kind: "Tool",
          status: 504,
          start: 1100,
          ms: 3000,
          size: "0 B",
          tries: 3,
          request: '{ "parcel": "PT-88120" }',
          response: '"The carrier did not answer"',
        },
        {
          id: "4",
          name: "track_parcel",
          kind: "Tool",
          status: 200,
          start: 4200,
          ms: 610,
          size: "312 B",
          request: '{ "parcel": "PT-88120" }',
          response: '{ "place": "Porto" }',
        },
        {
          id: "5",
          name: "write_reply",
          kind: "Model",
          status: 200,
          start: 4830,
          ms: 1900,
          size: "4.8 kB",
          request: '{ "tone": "kind" }',
          response: '{ "text": "It arrives on Friday." }',
        },
      ]}
    />
  )
}
