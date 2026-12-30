import { AgentTiming } from "@/components/swank/agent-timing"

export default function Demo() {
  return (
    <AgentTiming
      className="max-w-3xl"
      end={50}
      handoffs={[
        ["Beacon", "Scout", 8],
        ["Beacon", "Quill", 8],
        ["Scout", "Quill", 26],
        ["Quill", "Beacon", 40],
      ]}
      rows={[
        {
          agent: "Beacon",
          signal: [
            { at: 0, level: "think", label: "Plan" },
            { at: 8, level: "idle" },
            { at: 40, level: "think", label: "Review" },
          ],
        },
        {
          agent: "Scout",
          signal: [
            { at: 0, level: "idle" },
            { at: 8, level: "think" },
            { at: 12, level: "tool", label: "Search" },
            { at: 21, level: "think" },
            { at: 26, level: "idle" },
          ],
        },
        {
          agent: "Quill",
          signal: [
            { at: 0, level: "idle" },
            { at: 8, level: "think", label: "Outline" },
            { at: 17, level: "idle" },
            { at: 26, level: "think" },
            { at: 31, level: "tool", label: "Write file" },
            { at: 40, level: "idle" },
          ],
        },
      ]}
    />
  )
}
