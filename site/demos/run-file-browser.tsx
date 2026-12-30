import { Calculator, Globe, Save, Search, Table2 } from "lucide-react"

import { RunFileBrowser } from "@/components/swank/run-file-browser"

export default function Demo() {
  return (
    <RunFileBrowser
      className="max-w-3xl"
      folders={[
        {
          agent: "Finch",
          files: [
            { id: "1", name: "search.web", icon: <Search />, sent: "flour mills near Porto", got: "9 mills found" },
            { id: "2", name: "open.page", icon: <Globe />, sent: "cedarmill.example/prices", got: "25 kg for $31\n50 kg for $58" },
            { id: "3", name: "open.page-2", icon: <Globe />, sent: "rivermill.example", got: "The page did not load", failed: true },
            { id: "4", name: "save.note", icon: <Save />, sent: "Cedar Mill is cheapest for 25 kg", got: "Saved" },
          ],
        },
        {
          agent: "Tally",
          files: [
            { id: "5", name: "read.sheet", icon: <Table2 />, sent: "flour-2026.csv", got: "112 rows" },
            { id: "6", name: "run.sum", icon: <Calculator />, sent: "price * bags", got: "$2,418" },
          ],
        },
        { agent: "Nib", files: [{ id: "7", name: "write.doc", sent: "Supplier summary", got: "1 page" }] },
      ]}
    />
  )
}
