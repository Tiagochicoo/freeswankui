import { FaqColumns } from "@/components/swank/blocks/faq-columns"

export default function Demo() {
  return (
    <FaqColumns
      search
      title="Before you borrow a boat"
      text="The short answers. Longer ones live at the jetty."
      contact={{
        title: "Still on dry land?",
        text: "Hanne answers the phone from eight, usually with wet hands.",
        link: { label: "Call the jetty", href: "#call" },
      }}
      items={[
        {
          question: "Do I need a license?",
          answer: "No. Every boat is slow enough that the ducks overtake you. We show you the ropes for ten minutes and you are off.",
        },
        {
          question: "What if it rains?",
          answer: "Go anyway, there is a roof. If there is thunder we call you back and give you the hours again on another day.",
        },
        { question: "Can the dog come?", answer: "Please. There are life vests in three sizes, and biscuits." },
        { question: "How far can I get?", answer: "The battery lasts seven hours. That is the island and back, with a long lunch." },
        { question: "Where do I leave it?", answer: "Tie it up anywhere with a yellow post. We collect it in the evening." },
      ]}
    />
  )
}
