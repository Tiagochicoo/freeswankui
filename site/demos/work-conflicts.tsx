import { WorkConflicts } from "@/components/swank/work-conflicts"

export default function Demo() {
  return (
    <WorkConflicts
      className="max-w-3xl"
      agents={[
        { name: "Finch", owner: "Mina" },
        { name: "Nib", owner: "Ana" },
        { name: "Tally", owner: "Idris" },
        { name: "Baton", owner: "Mina" },
        { name: "Penny", owner: "Ryo" },
      ]}
      overlaps={[
        { id: "a", title: "Both edit the price list", detail: "Row 14 changed twice today", agents: ["Finch", "Tally"], urgency: "High" },
        { id: "b", title: "Two replies to Tom Reed", detail: "Both about order 4817", agents: ["Nib", "Baton"], urgency: "Medium" },
        { id: "c", title: "The same report twice", detail: "December sales", agents: ["Tally", "Penny"], urgency: "Low" },
      ]}
    />
  )
}
