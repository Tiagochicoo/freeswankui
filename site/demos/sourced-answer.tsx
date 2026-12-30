import { AIAnswer } from "@/components/swank/sourced-answer"

export default function Demo() {
  return (
    <AIAnswer
      className="max-w-xl"
      question="Why does sourdough need a long rise?"
      text="Wild yeast works slowly, so the dough needs hours to fill with gas. [1] The same time lets bacteria make the acids that give the bread its flavor. [2] A cold night in the fridge slows the yeast more than the bacteria, which makes the taste stronger. [2] [3]"
      sources={[
        {
          title: "How wild yeast raises bread",
          site: "Grain Journal",
          excerpt: "Natural starters hold far fewer yeast cells than packaged yeast, so rising takes longer.",
        },
        { title: "Acids in slow dough", site: "Bread Lab", excerpt: "Lactic and acetic acid build up over hours and set the flavor." },
        { title: "Cold proofing at home", site: "Kitchen Notes", excerpt: "At 4°C yeast nearly stops, while bacteria keep going." },
      ]}
      followUps={["How long can dough stay in the fridge?", "Can I speed up the rise?"]}
    />
  )
}
