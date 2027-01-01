import { SurveyForm, type SurveyQuestion } from "@/components/swank/survey-form"

const questions: SurveyQuestion[] = [
  { id: "again", kind: "scale", text: "How likely are you to stay with us again?", low: "Not at all", high: "Surely" },
  {
    id: "wrong",
    kind: "choice",
    many: true,
    text: "What should have been better?",
    help: "Pick any that fit.",
    options: ["The bed", "Noise at night", "Breakfast", "Check-in"],
    when: (answers) => typeof answers.again === "number" && answers.again < 7,
  },
  { id: "room", kind: "stars", text: "How was your room?" },
  { id: "why", kind: "choice", text: "What brought you here?", options: ["A holiday", "Work", "A family visit"] },
  { id: "more", kind: "text", optional: true, text: "Anything else we should know?", placeholder: "The view at breakfast was..." },
]

export default function Demo() {
  return <SurveyForm title="Your stay at Hotel Linden" className="max-w-md" questions={questions} />
}
