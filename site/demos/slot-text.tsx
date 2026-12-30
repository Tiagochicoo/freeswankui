import * as React from "react"

import { SlotText } from "@/components/swank/slot-text"

const meals = ["Pancakes on Sunday", "Dumplings at home", "Pizza with Leela", "Soup and an early night"]

export default function Demo() {
  const [turn, setTurn] = React.useState(0)
  return (
    <section className="flex min-h-88 w-full flex-col items-center justify-center px-4 py-8 text-center">
      <h2 className="flex min-h-[2.4em] items-center text-4xl font-semibold tracking-[-0.045em] sm:min-h-[1.2em] sm:text-6xl"><SlotText key={turn} text={meals[turn % meals.length]} /></h2>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-balance text-muted-foreground">Cannot agree on dinner? Spin once and stick with it.</p>
      <button type="button" onClick={() => setTurn(turn + 1)} className="mt-7 h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Spin again</button>
    </section>
  )
}
