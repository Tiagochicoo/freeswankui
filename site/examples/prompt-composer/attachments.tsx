import * as React from "react"
import { FileText, X } from "lucide-react"

import { PromptComposer } from "@/components/swank/prompt-composer"

export default function Example() {
  const [files, setFiles] = React.useState(["menu-draft.pdf", "prices.csv"])
  return (
    <PromptComposer
      className="w-full max-w-md"
      placeholder="Ask about these files"
      onSend={() => setFiles([])}
      attachments={
        files.length > 0 &&
        files.map((file) => (
          <span key={file} className="flex h-7 items-center gap-1.5 rounded-lg bg-muted pr-1 pl-2 text-xs">
            <FileText aria-hidden className="size-3.5 text-muted-foreground" />
            {file}
            <button type="button" aria-label={`Remove ${file}`} onClick={() => setFiles(files.filter((f) => f !== file))} className="flex size-5 items-center justify-center rounded-md outline-none hover:bg-foreground/8 focus-visible:ring-2 focus-visible:ring-ring">
              <X aria-hidden className="size-3" />
            </button>
          </span>
        ))
      }
    />
  )
}
