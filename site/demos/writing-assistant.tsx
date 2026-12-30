import { WritingAssistant } from "@/components/swank/writing-assistant"

export default function Demo() {
  return (
    <WritingAssistant
      className="max-w-md"
      title="What are we writing?"
      description="Pick a start, or say it in your own words."
      suggestions={["Thank a customer", "Say no kindly", "Shorten my text"]}
      onAsk={(text) =>
        new Promise((done) =>
          setTimeout(
            () =>
              done(
                text === "Say no kindly"
                  ? "Thank you for thinking of us. We can't take this on in January, but we would love to talk again in March."
                  : "Hi Julia, thank you for the kind words about the apron. Your note made the whole workshop smile. The next batch lands in March, and we will save one for you."
              ),
            900
          )
        )
      }
    />
  )
}
