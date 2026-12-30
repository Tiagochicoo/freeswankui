import * as React from "react"

import { cn } from "@/lib/utils"

/** Shows albums as cardboard covers. Point at one, or mark it as playing, and the vinyl comes halfway out, turning. */
export function RecordShelf({ albums, className, ...props }: Omit<React.ComponentProps<"ul">, "children"> & { albums: { src: string; title: string; by: string; onSelect?: () => void; playing?: boolean }[] }) {
  return (
    <ul className={cn("flex flex-wrap justify-center gap-x-20 gap-y-8 pr-18", className)} {...props}>
      {albums.map((album) => (
        <li key={album.title}>
          <button type="button" onClick={album.onSelect} aria-pressed={album.playing} data-playing={album.playing || undefined} className="group/album block text-left outline-none">
            <span className="relative block size-42">
              <span aria-hidden className="absolute inset-1 translate-x-[18%] transition-transform duration-500 ease-[cubic-bezier(0.2,1,0.3,1)] group-hover/album:translate-x-[46%] group-focus-visible/album:translate-x-[46%] group-data-playing/album:translate-x-[46%] motion-reduce:transition-none">
                <span className="block size-full rounded-full bg-[radial-gradient(circle,transparent_38%,#0c0c0e_38.5%_40%,transparent_40.5%_51%,#0c0c0e_51.5%_52.3%,transparent_53%_60%,#0c0c0e_60.5%_61.3%,transparent_62%),repeating-radial-gradient(circle,#131316_0_1px,#26262b_1px_2px)] shadow-[0_1px_2px_rgb(0_0_0/0.4),0_10px_20px_-8px_rgb(0_0_0/0.6)] ring-1 ring-black group-hover/album:animate-[spin_2.6s_linear_infinite] group-focus-visible/album:animate-[spin_2.6s_linear_infinite] group-data-playing/album:animate-[spin_2.6s_linear_infinite] motion-reduce:animate-none!">
                  <img src={album.src} alt="" className="absolute inset-[31%] size-[38%] rounded-full object-cover shadow-[0_0_0_1px_rgb(0_0_0/0.6)]" />
                  <span className="absolute inset-[31%] rounded-full shadow-[inset_0_0_0_5px_rgb(255_255_255/0.2)]" />
                  <span className="absolute inset-[48%] rounded-full bg-background shadow-[inset_0_1px_1px_rgb(0_0_0/0.6)]" />
                </span>
                {/* The shine stays put while the record turns under it. */}
                <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_20deg,transparent_4%,rgb(255_255_255/0.3)_10%,transparent_17%_52%,rgb(255_255_255/0.22)_60%,transparent_68%)] [mask-image:radial-gradient(circle,transparent_27.5%,#000_28%)]" />
              </span>
              <span className="relative block size-full overflow-hidden rounded-[min(5px,var(--radius,5px))] shadow-[0_1px_2px_rgb(0_0_0/0.3),0_18px_28px_-14px_rgb(0_0_0/0.6)] ring-1 ring-black/15 transition-transform duration-500 ease-[cubic-bezier(0.2,1,0.3,1)] group-hover/album:-translate-x-1 group-focus-visible/album:ring-2 group-focus-visible/album:ring-ring motion-reduce:transition-none">
                <img src={album.src} alt="" className="size-full object-cover" />
                {/* Cardboard: a folded spine on the left, an open edge on the right, and wear where the record presses. */}
                <span className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/0.3),rgb(255_255_255/0.28)_1.5%,transparent_4%,transparent_97%,rgb(0_0_0/0.22)),radial-gradient(circle,transparent_66%,rgb(255_255_255/0.13)_67.5%,transparent_69%)] shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]" />
              </span>
            </span>
            <span className="mt-3.5 block text-[15px] leading-tight font-semibold tracking-tight">{album.title}</span>
            <span className="mt-0.5 block text-sm text-muted-foreground">{album.by}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
