import { HelperTree } from "@/components/swank/helper-tree"

export default function Demo() {
  return (
    <HelperTree
      agents={[
        { id: "1", name: "Wick", task: "Plan the store opening", state: "running", cost: 0.12 },
        { id: "2", name: "Finch", task: "Find three suppliers", parent: "1", state: "done", cost: 0.31 },
        { id: "3", name: "Nib", task: "Write the invitation", parent: "1", state: "running", cost: 0.09 },
        { id: "4", name: "Penny", task: "Work out the budget", parent: "1", state: "waiting", cost: 0 },
        { id: "5", name: "Tally", task: "Compare their prices", parent: "2", state: "done", cost: 0.14 },
        { id: "6", name: "Baton", task: "Call the flour mill", parent: "2", state: "failed", cost: 0.05 },
      ]}
    />
  )
}
