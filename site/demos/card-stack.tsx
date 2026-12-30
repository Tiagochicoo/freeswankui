import { CardStack } from "@/components/swank/card-stack"

const notes = [
  { title: "Book the venue", text: "They hold the date until Friday.", when: "Today" },
  { title: "Taste the menu", text: "Ask about the vegetarian option.", when: "Tomorrow" },
  { title: "Send the invites", text: "Two hundred names, one spelling check.", when: "Next week" },
  { title: "Pick the music", text: "Nothing slower than 100 beats.", when: "Later" },
]

export default function Demo() {
  return (
    <CardStack label="To do" className="mb-10">
      {notes.map((note) => (
        <div key={note.title} className="flex h-44 w-76 flex-col rounded-2xl bg-card p-5 shadow-lg ring-1 ring-border">
          <p className="text-xs text-muted-foreground">{note.when}</p>
          <h3 className="mt-auto text-xl font-semibold tracking-tight">{note.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{note.text}</p>
        </div>
      ))}
    </CardStack>
  )
}
