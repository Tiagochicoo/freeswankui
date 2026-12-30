import * as React from "react"
import { AudioLines, CassetteTape, Coffee, FilePen, Inbox, ListOrdered, Moon, Radio, Ship } from "lucide-react"

import { DeskNav } from "@/components/swank/desk-nav"

export default function Demo() {
  const [active, setActive] = React.useState("in")
  return (
    <DeskNav
      title={
        <>
          <Radio className="size-4.5 text-rose-600 dark:text-rose-400" />
          Longwave
        </>
      }
      active={active}
      onSelect={setActive}
      onCreate={() => setActive("draft")}
      createLabel="New episode"
      user={{ name: "Julia Stone", note: "On air until four" }}
      sections={[
        {
          items: [
            { id: "in", label: "Listener mail", icon: <Inbox />, key: "m", unread: 7 },
            { id: "today", label: "Running order", icon: <ListOrdered />, key: "r" },
            { id: "draft", label: "Drafts", icon: <FilePen />, key: "d" },
          ],
        },
        {
          label: "Shows",
          items: [
            { id: "morning", label: "Before the kettle", icon: <Coffee />, key: "b", unread: 2 },
            { id: "sea", label: "Shipping news", icon: <Ship />, key: "s" },
            { id: "late", label: "Late requests", icon: <Moon />, key: "l" },
          ],
        },
        {
          label: "Library",
          items: [
            { id: "tapes", label: "Tapes", icon: <CassetteTape />, key: "t" },
            { id: "sounds", label: "Small sounds", icon: <AudioLines /> },
          ],
        },
      ]}
    />
  )
}
