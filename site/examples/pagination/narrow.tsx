import * as React from "react"

import { Pagination } from "@/components/swank/pagination"

export default function Example() {
  const [page, setPage] = React.useState(1)
  return (
    <div className="w-full max-w-72 rounded-2xl bg-card p-3 shadow-xs ring-1 ring-border/70">
      <Pagination noun="photos" page={page} onPageChange={setPage} total={96} pageSize={12} />
    </div>
  )
}
