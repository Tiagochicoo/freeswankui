import { TokenForecast } from "@/components/swank/token-forecast"

export default function Demo() {
  return (
    <TokenForecast
      title="Tokens per week"
      past={[12, 14, 13, 16, 18, 24, 27, 31]}
      limit={{ value: 50, label: "Plan limit, 50M" }}
      note={{ week: 4, label: "Second model added" }}
      forecast={[32, 35, 38, 41, 44].map((mid, i) => ({
        mid,
        likelyLow: mid - 2 - i,
        likelyHigh: mid + 2 + i,
        low: mid - 4 - i * 2.5,
        high: mid + 5 + i * 3,
      }))}
    />
  )
}
