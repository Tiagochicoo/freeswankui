import { AgentColumns } from "@/components/swank/agent-columns"

export default function Demo() {
  return (
    <AgentColumns
      className="max-w-4xl"
      agents={[
        {
          name: "Finch",
          task: "Compare flour suppliers",
          state: "Working",
          helpers: [
            { name: "Robin", text: "Read 14 price lists", done: true },
            { name: "Moss", text: "Calling two mills" },
            { name: "Wren", text: "Checking reviews" },
          ],
        },
        {
          name: "Nib",
          task: "Write the spring menu",
          state: "Needs you",
          helpers: [
            { name: "Echo", text: "Drafted 12 dishes", done: true },
            { name: "Dot", text: "Priced every dish", done: true },
            { name: "Sage", text: "Is the pesto nut free?" },
          ],
        },
        {
          name: "Tally",
          task: "Close the books",
          state: "Done",
          helpers: [
            { name: "Penny", text: "Matched 88 payments", done: true },
            { name: "Otto", text: "Checked the totals", done: true },
            { name: "Cole", text: "Filed the report", done: true },
          ],
        },
      ]}
    />
  )
}
