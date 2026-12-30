import { StatsBand } from "@/components/swank/blocks/stats-band"

export default function Demo() {
  return (
    <StatsBand
      title="One winter of shared snow shovels"
      text="What 61 streets did together between November and March."
      stats={[
        { value: 4318, label: "Paths cleared", text: "Most of them before seven" },
        { value: 92, suffix: "%", label: "Done by a neighbor", text: "Nobody was paid" },
        { value: 11.4, suffix: " min", label: "From call to shovel" },
        { value: 3, label: "Snowmen reported", text: "We suspect there were more" },
      ]}
    />
  )
}
