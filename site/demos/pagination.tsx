import * as React from "react"

import { Pagination } from "@/components/swank/pagination"

export default function Demo() {
  const [page, setPage] = React.useState(6)
  const [size, setSize] = React.useState(25)
  return <Pagination page={page} onPageChange={setPage} total={1284} pageSize={size} onPageSizeChange={setSize} />
}
