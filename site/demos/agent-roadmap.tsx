import { AgentRoadmap } from "@/components/swank/agent-roadmap"

export default function Demo() {
  return (
    <AgentRoadmap
      className="max-w-4xl"
      weeks={16}
      now={5.4}
      labels={[
        { label: "January", week: 0 },
        { label: "February", week: 4.4 },
        { label: "March", week: 8.4 },
        { label: "April", week: 12.8 },
      ]}
      groups={[
        {
          name: "Shop",
          items: [
            { id: "1", title: "Gift cards", agent: "Scout", start: 0, end: 5, progress: 1 },
            { id: "2", title: "New checkout", agent: "Tally", start: 3, end: 9, progress: 0.35, late: 2 },
          ],
        },
        {
          name: "Marketing",
          items: [
            { id: "3", title: "Spring newsletter", agent: "Quill", start: 4, end: 8, progress: 0.5 },
            { id: "4", title: "Opening day", agent: "Relay", start: 9, end: 14, progress: 0 },
          ],
        },
      ]}
    />
  )
}
