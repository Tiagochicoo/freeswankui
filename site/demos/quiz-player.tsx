import { QuizPlayer } from "@/components/swank/quiz-player"

export default function Demo() {
  return (
    <QuizPlayer
      className="max-w-md"
      title="The night sky"
      questions={[
        {
          id: "1",
          kind: "choice",
          text: "Which planet is the hottest?",
          options: ["Mercury", "Venus", "Mars", "Jupiter"],
          right: [1],
          why: "Venus is farther from the Sun than Mercury, but its thick air holds the heat in.",
        },
        {
          id: "2",
          kind: "order",
          text: "Order these from the smallest to the largest.",
          items: ["The Moon", "Mars", "Earth", "Neptune"],
          why: "Neptune is almost four times as wide as Earth.",
        },
        {
          id: "3",
          kind: "choice",
          text: "Which two of these planets have rings?",
          options: ["Saturn", "Earth", "Uranus", "Venus"],
          right: [0, 2],
          why: "All four giant planets have rings. Those of Uranus are thin and dark.",
        },
        {
          id: "4",
          kind: "blank",
          text: "What is the name of the galaxy we live in?",
          right: ["The Milky Way", "Milky Way"],
          why: "It holds at least a hundred billion stars.",
        },
      ]}
    />
  )
}
