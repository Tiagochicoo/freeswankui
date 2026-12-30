import { ChoiceCard } from "@/components/swank/choice-card"

export default function Demo() {
  return <ChoiceCard className="w-full max-w-md" question="Where should this go?" onSubmit={() => {}} choices={[{ value: "a", label: "Staging", description: "Safe to try." }, { value: "b", label: "Production", description: "Live for everyone." }]} />
}
