import { useSteps } from "@/components/swank/elapsed-time"
import { RunTransit } from "@/components/swank/run-transit"

export default function Demo() {
  const [tick] = useSteps(100000, 700)
  const at = tick % 30
  return (
    <RunTransit
      className="max-w-md"
      agent="Relay"
      from={{ name: "Shop", detail: "128 orders" }}
      to={{ name: "Warehouse", detail: "Porto" }}
      progress={at / 24}
      left={`${Math.max(1, 24 - at)} min left`}
    />
  )
}
