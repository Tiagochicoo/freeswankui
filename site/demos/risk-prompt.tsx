import { RiskPrompt } from "@/components/swank/risk-prompt"

export default function Demo() {
  return (
    <div className="w-full max-w-md space-y-3">
      <RiskPrompt agent="Baton" action="Refund order 4817" reason="The parcel is six days late and Tom asked for the money back." risk="High">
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
      </RiskPrompt>
      <RiskPrompt agent="Nib" action="Post the opening hours" risk="Low" autoAfter={45} />
    </div>
  )
}
