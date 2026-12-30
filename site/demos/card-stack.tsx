import { Mail, Martini, MapPin, Music } from "lucide-react"

import { CardStack } from "@/components/swank/card-stack"
import { images } from "../sample-images"

const notes = [
  { title: "Book the venue", text: "They hold the date until Friday.", when: "Today", who: "Ana Beck", cost: "$4,200", icon: MapPin, image: images[1] },
  { title: "Taste the menu", text: "Ask about the vegetarian option.", when: "Tomorrow", who: "Tom Reed", cost: "$68 a head", icon: Martini, image: images[6] },
  { title: "Send the invites", text: "Two hundred names, one spelling check.", when: "Next week", who: "Mina Okoye", cost: "$310", icon: Mail, image: images[3] },
  { title: "Pick the music", text: "Nothing slower than 100 beats.", when: "Later", who: "Ryo Tanabe", cost: "$950", icon: Music, image: images[7] },
]

export default function Demo() {
  return (
    <CardStack label="To do" className="mb-10">
      {notes.map(({ icon: Icon, ...note }) => (
        <article key={note.title} className="w-80 max-w-[calc(100vw-5rem)] rounded-2xl bg-card p-2 shadow-[0_1px_2px_rgb(0_0_0/0.08),0_18px_36px_-16px_rgb(0_0_0/0.3)] ring-1 ring-border dark:shadow-[0_18px_36px_-12px_black]">
          <div className="relative">
            <img src={note.image.src} alt="" draggable={false} className="h-32 w-full rounded-[10px] object-cover" />
            <span className="absolute top-2 left-2 flex items-center gap-1.5 rounded-lg bg-black/55 px-2 py-1 text-xs font-medium text-white backdrop-blur-md"><Icon aria-hidden className="size-3.5" />{note.when}</span>
          </div>
          <div className="px-3 pt-3.5 pb-2.5">
            <h3 className="text-xl leading-tight font-semibold tracking-tight">{note.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{note.text}</p>
            <p className="mt-3.5 flex justify-between border-t border-border pt-3 text-[13px]"><span>{note.who}</span><span className="font-medium tabular-nums">{note.cost}</span></p>
          </div>
        </article>
      ))}
    </CardStack>
  )
}
