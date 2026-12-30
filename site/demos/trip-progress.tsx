import { useSteps } from "@/components/swank/elapsed-time"
import { TripProgress } from "@/components/swank/trip-progress"

export default function Demo() {
  const [tick] = useSteps(100000, 700)
  const at = tick % 30
  return (
    <TripProgress
      className="max-w-md"
      agent="Baton"
      from={{ name: "Shop", detail: "128 orders" }}
      to={{ name: "Warehouse", detail: "Porto" }}
      progress={at / 24}
      left={`${Math.max(1, 24 - at)} min left`}
    />
  )
}
