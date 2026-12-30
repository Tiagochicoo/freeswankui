import { useSteps } from "@/components/swank/elapsed-time"
import { FallbackChain } from "@/components/swank/fallback-chain"

export default function Demo() {
  const [tick] = useSteps(1000, 1400)
  const at = tick % 6
  const names = [
    ["Deep", "Rate limit"],
    ["Balanced", "Timed out"],
    ["Quick", "Answered in 0.4s"],
  ]
  return (
    <FallbackChain
      className="max-w-3xl"
      tries={names.map(([name, note], i) => ({
        name,
        note: i < at ? note : i === at ? "Asking" : "Next in line",
        state: i > at ? "waiting" : i === at ? "trying" : i === 2 ? "answered" : "failed",
      }))}
    />
  )
}
