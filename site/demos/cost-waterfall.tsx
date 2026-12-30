import { CostWaterfall } from "@/components/swank/cost-waterfall"

export default function Demo() {
  return (
    <CostWaterfall
      className="w-full max-w-md"
      steps={[
        { label: "Write the report", kind: "Model", cost: 0.42, tokens: 28000 },
        { label: "Finch", kind: "Helper", cost: 0.21, tokens: 64000 },
        { label: "Read files", kind: "Model", cost: 0.12, tokens: 41000 },
        { label: "Web search", kind: "Tool", cost: 0.08, tokens: 0 },
        { label: "Check facts", kind: "Model", cost: 0.05, tokens: 9000 },
      ]}
    />
  )
}
