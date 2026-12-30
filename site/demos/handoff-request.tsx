import { HandoffRequest } from "@/components/swank/handoff-request"

export default function Demo() {
  return (
    <HandoffRequest
      className="w-full max-w-sm"
      agent="Baton"
      customer="Yusuf Demir"
      reason="waiting 4 min"
      summary="Yusuf's piano arrives Saturday, but the building bans deliveries on weekends."
      tried={[{ text: "Found the building's rules", worked: true }, { text: "Asked for a weekday slot" }, { text: "Offered free storage" }]}
      next="Call the building manager. They allowed an exception in May."
    />
  )
}
