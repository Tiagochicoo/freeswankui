import type { Doc } from "../doc-types"

export default {
  usage: `import { ReceiptPrinter } from "@/components/swank/receipt-printer"

<ReceiptPrinter title="Corner Cafe" lines={[{ label: "Coffee", value: "3.20" }]} total={{ label: "Total", value: "3.20" }} />`,
  api: [
    {
      component: "ReceiptPrinter",
      props: [
        { name: "lines", type: "{ label: string; value: string }[]", description: "The rows on the receipt." },
        { name: "total", type: "{ label: string; value: string }", description: "The last row, in bold." },
        { name: "title", type: "string", description: "The name at the top." },
        { name: "note", type: "string", description: "A line at the bottom." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
