import { DecisionInbox } from "@/components/swank/decision-inbox"

export default function Demo() {
  return (
    <DecisionInbox
      className="max-w-sm"
      onDecide={() => {}}
      decisions={[
        { id: "1", question: "Refund order 4821?", from: "Support agent", detail: "$64.00, arrived broken", answers: ["Refund", "Decline"] },
        { id: "2", question: "Publish the January post?", from: "Quill", answers: ["Publish", "Hold"] },
        { id: "3", question: "Renew the photo license?", from: "Ledger", detail: "$240 a year", answers: ["Renew", "Cancel it"] },
      ]}
    />
  )
}
