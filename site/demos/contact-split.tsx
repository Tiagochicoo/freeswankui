import { Clock, MapPin, Phone } from "lucide-react"

import { ContactSplit } from "@/components/swank/blocks/contact-split"
import { CoverArt } from "@/components/swank/cover-art"

export default function Demo() {
  return (
    <ContactSplit
      title="Come and make some noise"
      text="Rent a room by the hour, bring your own drums or borrow ours."
      topics={["Rent a room", "Lessons", "Lost and found"]}
      places={[
        { icon: <MapPin />, title: "Studio 9", text: "Behind the tram depot, blue door" },
        { icon: <Phone />, title: "555 0142", text: "Somebody picks up after three", href: "tel:5550142" },
        { icon: <Clock />, title: "Open late", text: "Every day from 10 until midnight" },
      ]}
      art={<CoverArt scene="tiles" palette="dawn" />}
      onSubmit={() => new Promise((done) => setTimeout(done, 900))}
    />
  )
}
