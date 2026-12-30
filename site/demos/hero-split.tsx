import { Waves } from "lucide-react"

import { HeroSplit } from "@/components/swank/blocks/hero-split"
import { CoverArt } from "@/components/swank/cover-art"

export default function Demo() {
  return (
    <HeroSplit
      title="A swimming club that fits around your tide"
      text="We send you the best hour to swim at your beach, and the names of three people who will be there too."
      action="Find my beach"
      proof={{ people: ["Ryo Tanabe", "Carla Pinto", "Britt Nyholm", "Idris Kaplan"], stars: 5, text: "2,140 swimmers on 63 beaches" }}
    >
      <div className="aspect-4/5 overflow-hidden rounded-4xl">
        <CoverArt scene="sea" palette="dawn" />
      </div>
      <div className="absolute bottom-8 -left-6 w-52 rounded-2xl bg-card/90 p-4 text-[13px] shadow-xl ring-1 ring-border/70 backdrop-blur max-md:left-4">
        <p className="text-muted-foreground">Next good hour</p>
        <p className="mt-0.5 text-xl font-semibold tracking-[-0.03em] tabular-nums">6:42 to 7:50</p>
        <p className="mt-2 flex items-center gap-1.5">
          <Waves className="size-3.5 text-brand-600 dark:text-brand-400" />
          Calm, 17 degrees
        </p>
      </div>
    </HeroSplit>
  )
}
