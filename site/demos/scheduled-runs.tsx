import { ScheduledRuns } from "@/components/swank/scheduled-runs"

export default function Demo() {
  return (
    <ScheduledRuns
      className="max-w-3xl"
      limit={10}
      tasks={[
        { id: "1", title: "Rewrite the size guide", size: 16 },
        { id: "2", title: "Read 400 reviews", size: 9 },
        { id: "3", title: "Tag photos", size: 7 },
        { id: "4", title: "Translate the menu", size: 6 },
        { id: "5", title: "Match payments", size: 5 },
        { id: "6", title: "Sort returns", size: 4 },
        { id: "7", title: "Update stock", size: 3 },
        { id: "8", title: "Check links", size: 2 },
        { id: "9", title: "Compare mills", size: 8 },
        { id: "10", title: "Plan the opening", size: 12 },
      ]}
    />
  )
}
