import { ModelCascade } from "@/components/swank/model-cascade"

export default function Demo() {
  return (
    <ModelCascade
      className="w-full max-w-sm"
      levels={[
        { name: "Quick", handled: 612, cost: 0.002 },
        { name: "Deep", handled: 171, cost: 0.031 },
        { name: "A person", handled: 37, cost: 1.2 },
      ]}
    />
  )
}
