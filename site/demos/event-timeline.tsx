import { FileText, Hammer, Music, PackageCheck } from "lucide-react"

import { EventTimeline } from "@/components/swank/event-timeline"

export default function Demo() {
  return (
    <EventTimeline
      label="Repair of a cello"
      limit={4}
      className="max-w-md"
      events={[
        {
          id: "in",
          title: "Cello handed in",
          when: "Mon 09:10",
          icon: <PackageCheck />,
          tone: "blue",
          text: "Brought in by Carla Pinto with a loose neck.",
        },
        {
          id: "look",
          title: "Repair estimate accepted",
          when: "Mon 14:35",
          icon: <FileText />,
          tone: "green",
          children: (
            <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 ring-1 ring-border/70">
              <span className="flex-1">
                <span className="block font-medium">New neck joint and strings</span>
                <span className="text-xs text-muted-foreground">Two days of work</span>
              </span>
              <span className="font-medium tabular-nums">$420</span>
            </div>
          ),
        },
        {
          id: "glue",
          title: "Joint glued and clamped",
          when: "Today 10:20",
          icon: <Hammer />,
          state: "now",
          tone: "amber",
          text: "It stays clamped until tomorrow morning.",
        },
        { id: "test", title: "Strings and sound check", when: "Thu", icon: <Music />, state: "next" },
        { id: "clean", title: "Polish", when: "Thu", state: "next" },
        { id: "out", title: "Ready to pick up", when: "Fri", state: "next", text: "We call when it is done." },
      ]}
    />
  )
}
