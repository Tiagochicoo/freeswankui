import type { Doc } from "../doc-types"

export default {
  usage: `import { Pagination } from "@/components/swank/pagination"

<Pagination page={page} onPageChange={onPageChange} total={total} pageSize={pageSize} />`,
  api: [
    {
      component: "Pagination",
      props: [
        { name: "page", type: "number", description: "Starts at 1." },
        { name: "onPageChange", type: "(page: number) => void", description: "Required." },
        { name: "total", type: "number", description: "Number of rows in the whole list." },
        { name: "pageSize", type: "number", description: "Required." },
        { name: "onPageSizeChange", type: "(size: number) => void", description: "" },
      ],
    },
  ],
} satisfies Doc
