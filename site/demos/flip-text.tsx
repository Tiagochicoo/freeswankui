import { ArrowRight } from "lucide-react"

import { FlipText } from "@/components/swank/flip-text"

const links = [["Rooms", "From $140"], ["Kitchen", "Noon to ten"], ["Garden", "Open now"], ["Find us", "By train"]]

export default function Demo() {
  return (
    <nav aria-label="Guest house" className="w-full max-w-xl divide-y divide-border border-y border-border [--swank-flip:var(--brand-600)]">
      {links.map(([name, more]) => (
        <a key={name} href="#/components" className="group flex items-center justify-between gap-4 rounded-sm py-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <FlipText text={name} to={more} className="text-3xl leading-tight font-semibold tracking-[-0.04em] sm:text-5xl" />
          <ArrowRight aria-hidden className="size-6 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-foreground" />
        </a>
      ))}
    </nav>
  )
}
