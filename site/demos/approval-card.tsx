import { ApprovalCard } from "@/components/swank/approval-card"

export default function Demo() {
  return (
    <div className="w-full max-w-md space-y-3">
      <ApprovalCard agent="Relay" action="Refund order 4817" reason="The parcel is six days late and Tom asked for the money back." risk="High">
        <dl className="space-y-1">
          {[
            ["Amount", "$86.40"],
            ["To", "Card ending in 4410"],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </ApprovalCard>
      <ApprovalCard agent="Quill" action="Post the opening hours" risk="Low" autoAfter={45} />
    </div>
  )
}
