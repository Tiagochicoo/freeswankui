import { SignalLines } from "@/components/swank/signal-lines"

export default function Demo() {
  return (
    <SignalLines
      className="max-w-3xl"
      end={50}
      handoffs={[
        ["Wick", "Finch", 8],
        ["Wick", "Nib", 8],
        ["Finch", "Nib", 26],
        ["Nib", "Wick", 40],
      ]}
      rows={[
        {
          agent: "Wick",
          signal: [
            { at: 0, level: "think", label: "Plan" },
            { at: 8, level: "idle" },
            { at: 40, level: "think", label: "Review" },
          ],
        },
        {
          agent: "Finch",
          signal: [
            { at: 0, level: "idle" },
            { at: 8, level: "think" },
            { at: 12, level: "tool", label: "Search" },
            { at: 21, level: "think" },
            { at: 26, level: "idle" },
          ],
        },
        {
          agent: "Nib",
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
