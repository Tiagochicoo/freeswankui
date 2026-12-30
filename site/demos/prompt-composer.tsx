import * as React from "react"
import { FolderOpen, Hand, Mic, Plus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { MenuSelect } from "@/components/swank/menu-select"
import { PromptComposer } from "@/components/swank/prompt-composer"

export default function Demo() {
  const [mode, setMode] = React.useState("Auto")
  return (
    <PromptComposer
      className="w-full max-w-md"
      rows={2}
      placeholder="Ask for anything"
      onSend={() => {}}
      tools={
        <>
          <SwankButton variant="ghost" size="icon" aria-label="Add"><Plus /></SwankButton>
          <SwankButton variant="ghost"><Hand />Ask first</SwankButton>
        </>
      }
      trailing={
        <>
          <MenuSelect label="Mode" variant="ghost" align="end" side="top" options={["Auto", "Fast", "Careful"]} value={mode} onValueChange={setMode} />
          <SwankButton variant="ghost" size="icon" aria-label="Dictate" className="max-sm:hidden"><Mic /></SwankButton>
        </>
      }
      footer={<><FolderOpen className="size-3.5" />Working in Summer menu</>}
    />
  )
}
