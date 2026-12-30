import * as React from "react"
import { Calendar, Folder, House, Mail, Music, Settings } from "lucide-react"

import { Dock } from "@/components/swank/dock"
import { images } from "../sample-images"

const places = [
  { label: "Home", icon: <House />, color: "#e8662c" },
  { label: "Mail", icon: <Mail />, color: "#1c7ed6", badge: 3 },
  { label: "Calendar", icon: <Calendar />, color: "#d6336c" },
  { label: "Files", icon: <Folder />, color: "#1098ad" },
  { label: "Music", icon: <Music />, color: "#7048e8" },
  { label: "Settings", icon: <Settings />, color: "#565e68" },
]

export default function Demo() {
  const [open, setOpen] = React.useState("Mail")
  return (
    <div className="relative flex h-72 w-full max-w-lg items-end justify-center overflow-hidden rounded-2xl pb-5 ring-1 ring-black/10">
      <img src={images[3].src} alt="" className="absolute inset-0 size-full object-cover" />
      <Dock className="relative max-sm:scale-85" items={places.map((place) => ({ ...place, active: place.label === open, onSelect: () => setOpen(place.label) }))} />
    </div>
  )
}
