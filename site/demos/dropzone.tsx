import * as React from "react"

import { Dropzone, type UploadFile } from "@/components/swank/dropzone"

export default function Demo() {
  const [files, setFiles] = React.useState<UploadFile[]>([
    { id: "a", name: "support-summary.pdf", size: 412_000, progress: 100 },
    { id: "b", name: "orders-december.csv", size: 2_300_000, progress: 62 },
    { id: "c", name: "team-photo.png", size: 31_000_000, progress: 0, error: "This file is over 25 MB." },
  ])
  return (
    <Dropzone
      className="max-w-sm"
      files={files}
      onAdd={(added) => setFiles([...files, ...added.map((file) => ({ id: crypto.randomUUID(), name: file.name, size: file.size, progress: 100 }))])}
      onRemove={(id) => setFiles(files.filter((file) => file.id !== id))}
      onRetry={(id) => setFiles(files.map((file) => (file.id === id ? { ...file, error: undefined, progress: 100 } : file)))}
    />
  )
}
