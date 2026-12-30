import * as React from "react"

import { Calendar, type CalendarEvent, startOfWeek } from "@/components/swank/calendar"
import { addDays } from "@/components/swank/month-grid"

const monday = startOfWeek(new Date())
const at = (day: number, hour: number, minutes: number) => {
  const start = addDays(monday, day)
  start.setHours(Math.floor(hour), (hour % 1) * 60)
  return { start, end: new Date(+start + minutes * 60000) }
}
const first: CalendarEvent[] = [
  { id: "1", title: "Team check-in", ...at(0, 9, 45), tone: "blue", people: ["Ana Beck", "Idris Kaplan"] },
  { id: "2", title: "Design review", ...at(1, 10.5, 90), tone: "violet", people: ["Ryo Tanabe", "Ana Beck", "Mina Okoye", "Leela Varma"] },
  { id: "3", title: "Customer call", ...at(2, 11, 60), tone: "green" },
  { id: "4", title: "Focus time", ...at(2, 11.5, 90), tone: "gray" },
  { id: "5", title: "Launch planning", ...at(3, 13, 120), tone: "amber", people: ["Mina Okoye", "Julia Stone"] },
  { id: "6", title: "Lunch with Tom", ...at(4, 12, 60), tone: "red" },
]
export default function Demo() {
  const [events, setEvents] = React.useState(first)
  const [selected, setSelected] = React.useState<string>()
  return (
    <Calendar
      className="h-[520px] overflow-hidden rounded-2xl shadow-xs ring-1 ring-border/70"
      events={events}
      selected={selected}
      onSelect={(event) => setSelected(event.id === selected ? undefined : event.id)}
      onChange={(event, start, end) => setEvents(events.map((item) => (item.id === event.id ? { ...item, start, end } : item)))}
      onCreate={(start) => setEvents([...events, { id: crypto.randomUUID(), title: "New event", start, end: new Date(+start + 3_600_000) }])}
    />
  )
}
