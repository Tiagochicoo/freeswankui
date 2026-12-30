import { AgentActivityLog } from "@/components/swank/agent-activity-log"

export default function Demo() {
  return (
    <AgentActivityLog
      className="w-full max-w-lg"
      entries={[
        { id: "1", agent: "Relay", text: "picked up 14 new messages", time: "9:02" },
        { id: "2", lane: 1, tone: "violet", parents: ["1"], agent: "Scout", text: "looked up 6 orders", time: "9:03" },
        { id: "3", parents: ["1"], agent: "Relay", text: "answered 8 people", time: "9:05" },
        { id: "4", lane: 1, tone: "violet", parents: ["2"], agent: "Scout", text: "found one lost parcel", time: "9:06" },
        {
          id: "5",
          parents: ["3", "4"],
          agent: "Relay",
          text: "wants to send Tom a new apron",
          time: "9:07",
          question: { yes: "Send it", no: "Not now" },
        },
      ]}
    />
  )
}
