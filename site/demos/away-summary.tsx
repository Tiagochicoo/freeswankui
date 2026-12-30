import { AwaySummary } from "@/components/swank/away-summary"

export default function Demo() {
  return (
    <AwaySummary
      className="w-full max-w-md"
      away="3 hours"
      items={[
        { id: "1", kind: "needs", text: "Pick a photo for the newsletter", detail: "Quill has three to choose from", action: "Choose" },
        { id: "2", kind: "failed", text: "The bank import stopped", detail: "The sign-in expired", action: "Retry" },
        { id: "3", kind: "done", text: "Answered 14 messages" },
        { id: "4", kind: "done", text: "Moved two deliveries to Friday" },
      ]}
    />
  )
}
