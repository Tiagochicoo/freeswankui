import { useSteps } from "@/components/swank/elapsed-time"
import { BackupModels } from "@/components/swank/backup-models"

export default function Demo() {
  const [tick] = useSteps(1000, 1400)
  const at = tick % 6
  const names = [
    ["Deep", "Rate limit"],
    ["Balanced", "Timed out"],
    ["Quick", "Answered in 0.4s"],
  ]
  return (
    <BackupModels
      className="max-w-3xl"
      tries={names.map(([name, note], i) => ({
        name,
        note: i < at ? note : i === at ? "Asking" : "Next in line",
        state: i > at ? "waiting" : i === at ? "trying" : i === 2 ? "answered" : "failed",
      }))}
    />
  )
}
