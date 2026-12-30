import { LatencyRange } from "@/components/swank/latency-range"

export default function Demo() {
  return (
    <LatencyRange
      title="Time to answer"
      target={4}
      hours={[
        [0.9, 2.1],
        [0.8, 2.4],
        [1.1, 2.9],
        [1.2, 3.3],
        [1.4, 4.6],
        [1.6, 5.2],
        [1.5, 4.8],
        [1.3, 3.6],
        [1.1, 3.1],
        [1, 2.8],
        [1.2, 3.4],
        [1.3, 4.3],
        [1.1, 3],
        [0.9, 2.6],
      ].map(([p50, p95], i) => ({ label: `${i + 1}:00`, p50, p95 }))}
    />
  )
}
