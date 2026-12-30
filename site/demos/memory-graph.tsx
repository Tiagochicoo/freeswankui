import { CreditCard, Mail, Search, Truck } from "lucide-react"

import { useSteps } from "@/components/swank/elapsed-time"
import { MemoryGraph } from "@/components/swank/memory-graph"

export default function Demo() {
  const [tick] = useSteps(600, 2200)
  const plans = [
    ["m1", "t1"],
    ["m2", "t2"],
    ["m3", "t3"],
    ["m1", "t4"],
  ]
  return (
    <MemoryGraph
      className="max-w-3xl"
      agent="Baton"
      using={plans[tick % 4]}
      memories={[
        { id: "m1", text: "Tom Reed's last order came late", source: "Order 4817" },
        { id: "m2", text: "Refunds over $100 need an OK", source: "Mina, December 12" },
        { id: "m3", text: "Customers like short emails", source: "Learned from 40 replies" },
      ]}
      tools={[
        { id: "t1", label: "Find an order", icon: <Search /> },
        { id: "t2", label: "Send a refund", icon: <CreditCard /> },
        { id: "t3", label: "Write an email", icon: <Mail /> },
        { id: "t4", label: "Book a courier", icon: <Truck /> },
      ]}
    />
  )
}
