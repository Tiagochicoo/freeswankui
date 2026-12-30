import { PromptLibrary } from "@/components/swank/prompt-library"

export default function Demo() {
  return (
    <PromptLibrary
      className="max-w-2xl"
      onUse={() => {}}
      templates={[
        {
          id: "1",
          title: "Follow up",
          group: "Sales",
          text: "Write a short follow-up to {{name}} about {{topic}}. Suggest a call on {{day}} and keep it under 80 words.",
        },
        {
          id: "2",
          title: "Explain a bill",
          group: "Support",
          text: "Explain the charge of {{amount}} on the {{month}} bill in plain words, and offer to change the plan.",
        },
        { id: "3", title: "Meeting notes", group: "Team", text: "Turn these notes into decisions and next steps, each with an owner from {{team}}." },
      ]}
    />
  )
}
