import { ModelRouter } from "@/components/swank/model-router"

export default function Demo() {
  return (
    <ModelRouter
      className="max-w-2xl"
      requests={840}
      models={[
        { name: "Deep", price: 310, quality: 96, ms: 1400 },
        { name: "Balanced", price: 90, quality: 88, ms: 620 },
        { name: "Quick", price: 14, quality: 74, ms: 210 },
      ]}
    />
  )
}
