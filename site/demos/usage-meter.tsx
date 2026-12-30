import { UsageMeter } from "@/components/swank/usage-meter"

export default function Demo() {
  return (
    <UsageMeter
      title="Agent credits"
      limit={10000}
      parts={[
        { label: "Support replies", value: 5200 },
        { label: "Research", value: 2150 },
        { label: "Drafts", value: 1090 },
      ]}
      daily={[2, 3, 3, 5, 4, 6, 8]}
      resets="Resets January 1"
      onUpgrade={() => {}}
    />
  )
}
