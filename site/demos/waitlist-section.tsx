import { WaitlistSection } from "@/components/swank/blocks/waitlist-section"

export default function Demo() {
  return (
    <WaitlistSection
      label="Opens in March"
      product="Tidepool"
      title="A sauna that floats"
      text="Two cabins on the water, a stove that burns driftwood, and a ladder straight into the sea. We let people in by number."
      waiting={2318}
      names={["Mina Okoye", "Carla Pinto", "Idris Kaplan", "Romy Keller"]}
      rewards={[
        { friends: 1, label: "Skip 100 places" },
        { friends: 3, label: "A free hour for two" },
        { friends: 8, label: "The cabin for a whole evening" },
      ]}
      onJoin={async (email) => {
        await new Promise((done) => setTimeout(done, 800))
        if (email.startsWith("test@")) throw new Error("This address is already in line.")
        return { place: 2319, link: "tidepool.example/j/7kq2", friends: 0 }
      }}
    />
  )
}
