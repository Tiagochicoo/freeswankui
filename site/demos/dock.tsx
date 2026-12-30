import * as React from "react"
import { Calendar, Folder, House, Mail, Music, Settings } from "lucide-react"

import { Dock } from "@/components/swank/dock"

const places = [{ label: "Home", icon: <House /> }, { label: "Mail", icon: <Mail /> }, { label: "Calendar", icon: <Calendar /> }, { label: "Files", icon: <Folder /> }, { label: "Music", icon: <Music /> }, { label: "Settings", icon: <Settings /> }]

export default function Demo() {
  const [open, setOpen] = React.useState("Mail")
  return <Dock className="pt-16" items={places.map((place) => ({ ...place, active: place.label === open, onSelect: () => setOpen(place.label) }))} />
}
