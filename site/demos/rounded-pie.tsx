import { RoundedPie } from "@/components/swank/rounded-pie"

export default function Demo() {
  return (
    <RoundedPie
      title="Visitors"
      slices={[
        { label: "Search", value: 4820 },
        { label: "Direct", value: 3110 },
        { label: "Social", value: 1940 },
        { label: "Email", value: 1260 },
      ]}
    />
  )
}
