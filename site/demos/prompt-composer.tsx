import * as React from "react"
import { FolderOpen, Hand, Mic, Plus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { MenuSelect } from "@/components/swank/menu-select"
import { ComposerFile, fileSize, PromptComposer } from "@/components/swank/prompt-composer"

import { images } from "../sample-images"

type Item = { name: string; detail: string; image?: string }

export default function Demo() {
  const [mode, setMode] = React.useState("Auto")
  const [busy, setBusy] = React.useState(false)
  const [text, setText] = React.useState("Turn the draft into a one-page summer menu, and use this photo at the top")
  const [files, setFiles] = React.useState<Item[]>([
    { name: "terrace.jpg", detail: "1.4 MB", image: images[6].src },
    { name: "menu-draft.pdf", detail: "3 pages" },
  ])
  const picker = React.useRef<HTMLInputElement>(null)
  const add = (list: File[]) =>
    setFiles([...files, ...list.map((file) => ({ name: file.name, detail: fileSize(file.size), image: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined }))])
  React.useEffect(() => {
    if (!busy) return
    const timer = setTimeout(() => setBusy(false), 6000)
    return () => clearTimeout(timer)
  }, [busy])
  return (
    <PromptComposer
      className="w-full max-w-lg"
      rows={2}
      placeholder={busy ? "Working on it" : "Ask for anything"}
      value={text}
      onValueChange={setText}
      busy={busy}
      onStop={() => setBusy(false)}
      onFiles={add}
      onSend={() => {
        setFiles([])
        setBusy(true)
      }}
      attachments={files.length > 0 && files.map((file, i) => <ComposerFile key={i} {...file} onRemove={() => setFiles(files.filter((_, n) => n !== i))} />)}
      tools={
        <>
          <input
            ref={picker}
            type="file"
            multiple
            hidden
            onChange={(event) => {
              add([...(event.target.files ?? [])])
              event.target.value = ""
            }}
          />
          <SwankButton variant="ghost" size="icon" aria-label="Attach files" onClick={() => picker.current?.click()}><Plus /></SwankButton>
          <SwankButton variant="ghost" className="max-sm:hidden"><Hand />Ask first</SwankButton>
        </>
      }
      trailing={
        <>
          <MenuSelect label="Mode" variant="ghost" align="end" side="top" options={["Auto", "Fast", "Careful"]} value={mode} onValueChange={setMode} />
          <SwankButton variant="ghost" size="icon" aria-label="Dictate"><Mic /></SwankButton>
        </>
      }
      footer={<><FolderOpen aria-hidden className="size-3.5" />Working in Summer menu</>}
    />
  )
}
