import { BellRing, HeartHandshake, Languages, ScanBarcode, Search, Users } from "lucide-react"

import { FeatureListGrid } from "@/components/swank/blocks/feature-list-grid"
import { SectionHeading } from "@/components/swank/section-heading"

export default function Demo() {
  return (
    <FeatureListGrid
      heading={<SectionHeading title="Small library, big shelves">What you get on the first morning.</SectionHeading>}
      items={[
        { icon: <ScanBarcode />, title: "Lend with a camera", text: "Point a phone at the back cover. That is the whole process." },
        { icon: <BellRing />, title: "Polite reminders", text: "Three days before, on the day, and then we let it go." },
        { icon: <Users />, title: "Families on one card", text: "Four readers, one card, and nobody sees the birthday surprise." },
        { icon: <Languages />, title: "Eleven languages", text: "Readers choose theirs when they join." },
        { icon: <Search />, title: "Finds the blue one", text: "Search by color, by mood or by half a title." },
        { icon: <HeartHandshake />, title: "Borrow from next door", text: "Ask nine partner libraries with one tap." },
      ]}
    />
  )
}
