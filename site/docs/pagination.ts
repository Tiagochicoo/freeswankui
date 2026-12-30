import type { Doc } from "../doc-types"

export default {
  usage: `import { Pagination } from "@/components/swank/pagination"

<Pagination page={page} onPageChange={setPage} total={1284} pageSize={25} noun="orders" />`,
  examples: [
    { file: "narrow", title: "In a narrow box", description: "It looks at its own width, not the screen's. The numbers make way for the current page and the count." },
  ],
  api: [
    {
      component: "Pagination",
      props: [
        { name: "page", type: `number`, description: "The current page. The first one is 1." },
        { name: "onPageChange", type: `(page: number) => void`, description: "Called with the new page." },
        { name: "total", type: `number`, description: "How many rows the whole list has." },
        { name: "pageSize", type: `number`, description: "How many rows a page has." },
        { name: "onPageSizeChange", type: `(size: number) => void`, description: "Adds the page size menu. The page changes too, so the first row in view stays in view." },
        { name: "pageSizes", type: `number[]`, default: `[10, 25, 50]`, description: "What the menu offers." },
        { name: "noun", type: `string`, description: "What the rows are, such as orders." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the arrows, the pages and the menu." },
    { keys: "Enter, Space", action: "Go to the page." },
  ],
} satisfies Doc
