import { SuggestText } from "@/components/swank/suggest-text"

const lines = [
  { typed: "Remind me to call", suggestion: " the bank on Monday" },
  { typed: "Split the bill", suggestion: " between the four of us" },
]

export default function Demo() {
  return <SuggestText lines={lines} className="min-h-28 w-full max-w-lg text-3xl font-semibold tracking-[-0.03em] sm:text-4xl" />
}
