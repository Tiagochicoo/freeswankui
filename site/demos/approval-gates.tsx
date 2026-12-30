import { ApprovalGates } from "@/components/swank/approval-gates"

export default function Demo() {
  return (
    <ApprovalGates
      className="max-w-md"
      gates={[
        {
          id: "1",
          agent: "Finch",
          title: "Change the late fee",
          detail: "The policy page says $5. The code still says $8.",
          change: "  export const fees = {\n-   late: 8,\n+   late: 5,\n  }",
        },
        { id: "2", agent: "Baton", title: "Email 41 customers", detail: "They all have an order that is more than five days late." },
        { id: "3", agent: "Tally", title: "Pay the flour invoice", detail: "Cedar Mill, $1,240, due on Friday." },
      ]}
    />
  )
}
