import { useSteps } from "@/components/swank/elapsed-time"
import { ModelDownload } from "@/components/swank/model-download"

export default function Demo() {
  const [tick] = useSteps(100000, 220)
  const step = tick % 80
  const layers = [
    ["a80f", 3.2, 0.028],
    ["66b9", 1.4, 0.05],
    ["e2f1", 0.6, 0.09],
    ["19ce", 0.01, 0.5],
  ] as const
  return (
    <ModelDownload
      className="w-full max-w-sm"
      name="Brook 8B"
      speed={0.42}
      state={step < 37 ? "downloading" : step < 46 ? "checking" : step < 55 ? "loading" : "ready"}
      layers={layers.map(([id, size, rate]) => ({ id, size, done: Math.min(1, step * rate) }))}
    />
  )
}
