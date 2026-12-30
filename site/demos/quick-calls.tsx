import { QuickCalls } from "@/components/swank/quick-calls"

export default function Demo() {
  return (
    <QuickCalls
      className="max-w-sm"
      onDecide={() => {}}
      decisions={[
        { id: "1", question: "Refund order 4821?", from: "Support agent", detail: "$64.00, arrived broken", answers: ["Refund", "Decline"] },
        { id: "2", question: "Publish the January post?", from: "Nib", answers: ["Publish", "Hold"] },
        { id: "3", question: "Renew the photo license?", from: "Penny", detail: "$240 a year", answers: ["Renew", "Cancel it"] },
      ]}
    />
  )
}
