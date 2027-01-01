import { RadialBars } from "@/components/swank/radial-bars"

export default function Demo() {
  return (
    <div className="w-full max-w-md rounded-2xl bg-card p-5 shadow-xs ring-1 ring-border/70">
      <RadialBars
        title="Garden water this week"
        format={(value) => `${value} l`}
        bars={[
          { label: "Vegetable beds", value: 168, max: 200 },
          { label: "Greenhouse", value: 74, max: 120 },
          { label: "Fruit trees", value: 35, max: 90 },
        ]}
      />
    </div>
  )
}
