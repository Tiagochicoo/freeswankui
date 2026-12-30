import { AgentBoard } from "@/components/swank/agent-board"

export default function Demo() {
  return (
    <AgentBoard
      className="max-w-4xl"
      agents={[{ name: "Scout", working: true }, { name: "Quill", working: true }, { name: "Tally" }, { name: "Relay", working: true }]}
      projects={[
        {
          id: "a",
          name: "Spring menu",
          results: [
            { id: "r1", label: "12 dishes written" },
            { id: "r2", label: "Send to the printer", asks: true },
          ],
        },
        { id: "b", name: "New supplier", results: [{ id: "r3", label: "9 mills compared" }] },
        { id: "c", name: "December books", results: [{ id: "r4", label: "File the report", asks: true }] },
      ]}
      links={[
        { agent: "Scout", project: "b" },
        { agent: "Scout", project: "a" },
        { agent: "Quill", project: "a" },
        { agent: "Tally", project: "b" },
        { agent: "Tally", project: "c" },
        { agent: "Relay", project: "c" },
      ]}
    />
  )
}
