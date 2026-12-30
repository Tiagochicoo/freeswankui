import { TokenBudget } from "@/components/swank/token-budget"

export default function Demo() {
  return (
    <TokenBudget
      className="w-full max-w-sm"
      limit={40000}
      runs={[22, 31, 28, 46, 35, 19, 38, 57, 33, 26, 41, 30, 24, 36].map((value, i) => ({
        label: `Run ${i + 201}`,
        tokens: value * 1000,
        model: i % 3 ? "Balanced" : "Deep",
      }))}
    />
  )
}
