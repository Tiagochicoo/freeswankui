import { ToolActivity } from "@/components/swank/tool-activity"

const calls = (seed: number) =>
  Array.from({ length: 21 }, (_, i) => Math.max(0, Math.round(14 * Math.sin(i * 0.7 + seed) + 10 * Math.cos(i * 1.9 * seed))))
export default function Demo() {
  return (
    <ToolActivity
      className="w-full max-w-md"
      tools={[
        { tool: "Search", calls: calls(1) },
        { tool: "Orders", calls: calls(2) },
        { tool: "Mail", calls: calls(3) },
        { tool: "Calendar", calls: calls(4.4) },
        { tool: "Files", calls: calls(5.2) },
      ]}
    />
  )
}
