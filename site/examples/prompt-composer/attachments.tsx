import * as React from "react"

import { ComposerFile, fileSize, PromptComposer } from "@/components/swank/prompt-composer"

const start = [
  { name: "menu-draft.pdf", detail: "212 kB" },
  { name: "prices.csv", detail: "Uploading", loading: true },
  { name: "old-scan.tiff", detail: "Too big, the limit is 20 MB", failed: true },
]

export default function Example() {
  const [files, setFiles] = React.useState<{ name: string; detail: string; loading?: boolean; failed?: boolean }[]>(start)
  return (
    <PromptComposer
      className="w-full max-w-md"
      placeholder="Ask about these files"
      allowEmpty={files.length > 0}
      onSend={() => setFiles([])}
      onFiles={(added) => setFiles([...files, ...added.map((file) => ({ name: file.name, detail: fileSize(file.size) }))])}
      attachments={files.length > 0 && files.map((file, i) => <ComposerFile key={i} {...file} onRemove={() => setFiles(files.filter((_, n) => n !== i))} />)}
    />
  )
}
