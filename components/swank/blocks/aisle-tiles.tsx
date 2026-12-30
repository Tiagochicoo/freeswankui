import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { ProductArt, type ProductKind } from "@/components/swank/product-art"
import { cn } from "@/lib/utils"

export type Aisle = {
  title: string
  text: string
  href: string
  kind: ProductKind
  color: string
  /** Tile color. */ tint: string
  size?: "wide" | "tall"
}

export function AisleTiles({ heading, aisles, className }: { heading?: React.ReactNode; aisles: Aisle[]; className?: string }) {
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-14", className)}>
      {heading && <div className="mb-8">{heading}</div>}
      <ul className="grid grid-flow-dense auto-rows-[210px] grid-cols-2 gap-4 md:grid-cols-4">
        {aisles.map((aisle) => (
          <li key={aisle.title} className={cn(aisle.size === "wide" && "col-span-2", aisle.size === "tall" && "row-span-2")}>
            <a
              href={aisle.href}
              className="group relative block size-full overflow-hidden rounded-3xl text-neutral-950 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              style={{ background: aisle.tint }}
            >
              <span className="relative z-10 block p-5">
                <span className="block text-lg leading-tight font-semibold tracking-[-0.025em]">{aisle.title}</span>
                <span className="mt-0.5 block text-sm text-neutral-950/65">{aisle.text}</span>
              </span>
              <span
                className={cn(
                  "absolute transition-[scale,rotate] duration-500 ease-out group-hover:scale-108 group-hover:-rotate-3 motion-reduce:transition-none",
                  aisle.size === "tall"
                    ? "inset-x-0 bottom-2 aspect-square"
                    : aisle.size === "wide"
                      ? "right-4 -bottom-4 size-52"
                      : "-right-4 -bottom-4 size-40"
                )}
              >
                <ProductArt kind={aisle.kind} color={aisle.color} />
              </span>
              <span
                aria-hidden
                className="absolute bottom-4 left-4 flex size-9 items-center justify-center rounded-full bg-white/70 transition-colors group-hover:bg-neutral-950 group-hover:text-white"
              >
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
