import * as React from "react"

import { Pagination } from "@/components/swank/pagination"

const names = ["Ana Beck", "Tom Reed", "Mina Okoye", "Ryo Tanabe", "Carla Pinto", "Idris Kaplan", "Leela Varma", "Julia Stone"]

export default function Demo() {
  const [page, setPage] = React.useState(6)
  const [size, setSize] = React.useState(25)
  const first = (page - 1) * size
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
      <ul className="divide-y divide-border/60 tabular-nums">
        {[0, 1, 2, 3, 4].map((i) => {
          const n = first + i
          return (
            <li key={i} className="flex h-10 items-center gap-4 px-4">
              <span className="w-14 text-muted-foreground">#{(4310 - n).toLocaleString("en-US", { useGrouping: false })}</span>
              <span className="min-w-0 flex-1 truncate font-medium">{names[(n * 5 + 3) % names.length]}</span>
              <span className="text-muted-foreground max-sm:hidden">{(n % 4) + 2} items</span>
              <span className="w-16 text-right">${(18 + ((n * 37) % 160) + 0.5).toFixed(2)}</span>
            </li>
          )
        })}
      </ul>
      <Pagination
        className="border-t border-border/70 bg-muted/40 px-4 py-2.5"
        noun="orders"
        page={page}
        onPageChange={setPage}
        total={1284}
        pageSize={size}
        onPageSizeChange={setSize}
      />
    </div>
  )
}
