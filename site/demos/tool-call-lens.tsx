import { type LensCall, ToolCallLens } from "@/components/swank/tool-call-lens"

const calls: LensCall[] = Array.from({ length: 90 }, (_, i) => {
  const slow = i > 48 && i < 62
  return {
    at: i * 1.3 + (i % 3) * 0.3,
    ms: (slow ? 2600 : 420) + ((i * 7919) % (slow ? 2400 : 600)),
    tool: slow ? "Carrier" : ["Search", "Orders", "Mail"][i % 3],
    failed: slow && i % 4 === 0,
  }
})
export default function Demo() {
  return (
    <ToolCallLens
      className="max-w-2xl"
      calls={calls}
      explain={(list) => {
        const slow = list.filter((call) => call.ms > 2000)
        return list.length === 0
          ? "There were no calls in this window."
          : slow.length > 3
            ? `${slow.length} calls were slow here, nearly all to ${slow[0].tool}. It started timing out and Scout kept trying again.`
            : "Nothing unusual happened here."
      }}
    />
  )
}
