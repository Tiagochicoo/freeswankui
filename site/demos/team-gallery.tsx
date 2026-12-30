import { TeamGallery } from "@/components/swank/blocks/team-gallery"
import { SectionHeading } from "@/components/swank/section-heading"

export default function Demo() {
  return (
    <TeamGallery
      heading={
        <SectionHeading align="left" title="Seven people and a kiln">
          We make tiles for old houses. Say hello when you pass by.
        </SectionHeading>
      }
      open={{ title: "This could be you", text: "We need a second pair of steady hands.", href: "#join" }}
      people={[
        { name: "Carla Pinto", role: "Glazes", about: "Has named 214 shades of green." },
        { name: "Romy Keller", role: "Patterns", about: "Draws with both hands at once." },
        { name: "Ryo Tanabe", role: "Kiln", about: "Can hear 900 degrees." },
        { name: "Idris Kaplan", role: "Deliveries", about: "Has not broken one since 2019." },
        { name: "Leela Varma", role: "Restoration", about: "Finds the missing tile in an attic." },
        { name: "Britt Nyholm", role: "Workshop", about: "Knows where the good clay is." },
        { name: "Tom Reed", role: "Numbers", about: "Counts tiles in his sleep." },
      ]}
    />
  )
}
