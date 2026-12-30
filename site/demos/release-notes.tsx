import { ReleaseNotes } from "@/components/swank/blocks/release-notes"
import { CoverArt } from "@/components/swank/cover-art"
import { SectionHeading } from "@/components/swank/section-heading"

export default function Demo() {
  return (
    <ReleaseNotes
      heading={<SectionHeading align="left" title="What changed on the bench" />}
      releases={[
        {
          version: "7.2",
          date: "18 March",
          title: "The bench can stay warm",
          text: "Set a time and the seat heats up before your first visitor.",
          art: <CoverArt scene="dunes" palette="dawn" />,
          changes: [
            { kind: "New", text: "Seat heating by the hour" },
            { kind: "Better", text: "The lamp fades instead of jumping" },
            { kind: "Fixed", text: "Pigeons no longer count as guests" },
          ],
        },
        {
          version: "7.1",
          date: "2 March",
          title: "Quieter armrests",
          changes: [
            { kind: "Better", text: "Charging makes no sound at night" },
            { kind: "Fixed", text: "The clock survives the change to summer time" },
          ],
        },
      ]}
    />
  )
}
