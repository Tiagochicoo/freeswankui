import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { SideSheet } from "@/components/swank/side-sheet"
import { TextField } from "@/components/swank/text-field"

const guests = [
  { name: "Leela Varma", note: "Vegetarian", seat: "Table 2" },
  { name: "Idris Kaplan", note: "No nuts", seat: "Table 2" },
  { name: "Romy Keller", note: "", seat: "Table 5" },
]

export default function Demo() {
  const [side, setSide] = React.useState<"right" | "left" | "bottom">("right")
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState("Winter supper")
  const show = (next: typeof side) => {
    setSide(next)
    setOpen(true)
  }
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <SwankButton variant="primary" onClick={() => show("right")}>
        Edit the event
      </SwankButton>
      <SwankButton onClick={() => show("left")}>From the left</SwankButton>
      <SwankButton onClick={() => show("bottom")}>From the bottom</SwankButton>
      <SideSheet
        open={open}
        onOpenChange={setOpen}
        side={side}
        title="Winter supper"
        description="Friday, January 15 at 19:00"
        footer={
          <>
            <SwankButton onClick={() => setOpen(false)}>Cancel</SwankButton>
            <SwankButton variant="primary" onClick={() => setOpen(false)}>
              Save changes
            </SwankButton>
          </>
        }
      >
        <div className="space-y-5">
          <TextField label="Event name" value={name} onValueChange={setName} />
          <section>
            <h3 className="font-medium">Guests</h3>
            <ul className="mt-2 divide-y divide-border/70 rounded-xl ring-1 ring-border/70">
              {guests.map((guest) => (
                <li key={guest.name} className="flex items-center gap-3 px-3 py-2.5">
                  <span className="flex-1">
                    <span className="block font-medium">{guest.name}</span>
                    {guest.note && <span className="text-xs text-muted-foreground">{guest.note}</span>}
                  </span>
                  <span className="text-xs text-muted-foreground">{guest.seat}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </SideSheet>
    </div>
  )
}
