import { AgentFleet } from "@/components/swank/agent-fleet"

export default function Demo() {
  return (
    <AgentFleet
      className="max-w-4xl"
      agents={[
        {
          name: "Scout",
          task: "Compare flour suppliers",
          state: "Working",
          helpers: [
            { name: "Fern", text: "Read 14 price lists", done: true },
            { name: "Moss", text: "Calling two mills" },
            { name: "Wren", text: "Checking reviews" },
          ],
        },
        {
          name: "Quill",
          task: "Write the spring menu",
          state: "Needs you",
          helpers: [
            { name: "Echo", text: "Drafted 12 dishes", done: true },
            { name: "Sage", text: "Checking allergens" },
          ],
        },
        {
          name: "Tally",
          task: "Close the books",
          state: "Done",
          helpers: [
            { name: "Ledger", text: "Matched 88 payments", done: true },
            { name: "Cole", text: "Filed the report", done: true },
          ],
        },
      ]}
    />
  )
}
