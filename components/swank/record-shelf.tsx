import * as React from "react"

import { cn } from "@/lib/utils"

/** Shows albums as cardboard covers. Point at one and the vinyl comes halfway out, turning. */
export function RecordShelf({ albums, className, ...props }: Omit<React.ComponentProps<"ul">, "children"> & { albums: { src: string; title: string; by: string; onSelect?: () => void }[] }) {
  return (
    <ul className={cn("flex flex-wrap justify-center gap-x-16 gap-y-8 pr-12", className)} {...props}>
      {albums.map((album) => (
        <li key={album.title}>
          <button type="button" onClick={album.onSelect} className="group/album block text-left outline-none">
            <span className="relative block size-40">
              <span aria-hidden className="absolute inset-1 translate-x-[18%] transition-transform duration-500 ease-[cubic-bezier(0.2,1,0.3,1)] group-hover/album:translate-x-[46%] group-focus-visible/album:translate-x-[46%] motion-reduce:transition-none">
                <span className="block size-full rounded-full bg-[radial-gradient(circle,transparent_19%,#18181b_19.5%),repeating-radial-gradient(circle,#18181b_0_2px,#27272a_2px_3px)] shadow-lg ring-1 ring-white/10 group-hover/album:animate-[spin_2.6s_linear_infinite] group-focus-visible/album:animate-[spin_2.6s_linear_infinite] motion-reduce:animate-none!">
                  <span className="absolute inset-0 rounded-full bg-[conic-gradient(transparent_8%,rgb(255_255_255/0.16)_14%,transparent_20%,transparent_58%,rgb(255_255_255/0.16)_64%,transparent_70%)]" />
                  <img src={album.src} alt="" className="absolute inset-[32%] size-[36%] rounded-full object-cover" />
                  <span className="absolute inset-[48%] rounded-full bg-background" />
                </span>
              </span>
              <img src={album.src} alt="" className="relative size-full rounded-md object-cover shadow-xl ring-1 ring-black/10 group-focus-visible/album:ring-2 group-focus-visible/album:ring-ring" />
            </span>
            <span className="mt-3 block text-sm font-medium">{album.title}</span>
            <span className="block text-sm text-muted-foreground">{album.by}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
