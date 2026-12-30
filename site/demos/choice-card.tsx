import { ChoiceCard } from "@/components/swank/choice-card"

export default function Demo() {
  return (
    <ChoiceCard
      className="w-full max-w-md"
      question="Where should I publish this first?"
      allowOther
      choices={[
        { value: "staging", label: "Staging", description: "Only your team can see it.", recommended: true },
        { value: "beta", label: "Beta group", description: "120 people who asked to try new things." },
        { value: "production", label: "Production", description: "Live for everyone right away." },
      ]}
      onSubmit={() => {}}
    />
  )
}
