import { WorkConflicts } from "@/components/swank/work-conflicts"

export default function Demo() {
  return (
    <WorkConflicts
      className="max-w-3xl"
      agents={[
        { name: "Scout", owner: "Mina" },
        { name: "Quill", owner: "Ana" },
        { name: "Tally", owner: "Omar" },
        { name: "Relay", owner: "Mina" },
        { name: "Ledger", owner: "Kenji" },
      ]}
      overlaps={[
        { id: "a", title: "Both edit the price list", detail: "Row 14 changed twice today", agents: ["Scout", "Tally"], urgency: "High" },
        { id: "b", title: "Two replies to Tom Reed", detail: "Both about order 4817", agents: ["Quill", "Relay"], urgency: "Medium" },
        { id: "c", title: "The same report twice", detail: "December sales", agents: ["Tally", "Ledger"], urgency: "Low" },
      ]}
    />
  )
}
