import { useSteps } from "@/components/swank/elapsed-time"
import { RunSubway } from "@/components/swank/run-subway"

export default function Demo() {
  const [tick] = useSteps(100000, 1100)
  const go = (steps: number, offset: number) => Math.min(1, Math.max(0, ((tick % 11) - offset) / steps))
  return (
    <RunSubway
      className="max-w-4xl"
      lines={[
        {
          agent: "Beacon",
          tone: "blue",
          train: go(7, 0),
          stations: [
            { x: 0, y: 1, label: "Brief", done: true, above: true },
            { x: 1, y: 1, label: "Plan", change: true, above: true },
            { x: 3, y: 1, label: "Watch", above: true },
            { x: 5, y: 1, label: "Join", change: true, above: true },
            { x: 7, y: 1, label: "Report", above: true },
          ],
        },
        {
          agent: "Scout",
          tone: "violet",
          train: go(4, 1),
          stations: [
            { x: 1, y: 1, label: "", change: true },
            { x: 2, y: 0, label: "Search", above: true },
            { x: 3.5, y: 0, label: "Read", above: true },
            { x: 5, y: 1, label: "", change: true },
          ],
        },
        {
          agent: "Quill",
          tone: "green",
          train: go(6, 2),
          stations: [
            { x: 1, y: 1, label: "", change: true },
            { x: 2.2, y: 2, label: "Outline" },
            { x: 3.5, y: 2, label: "Draft" },
            { x: 5, y: 2, label: "Edit" },
            { x: 6.5, y: 2, label: "Publish" },
          ],
        },
      ]}
    />
  )
}
