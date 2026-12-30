import type { Doc } from "../doc-types"

export default {
  usage: `import { Dropzone } from "@/components/swank/dropzone"

<Dropzone files={files} onAdd={onAdd} onRemove={onRemove} />`,
  api: [
    {
      component: "Dropzone",
      props: [
        { name: "files", type: "UploadFile[]", description: "The files to show." },
        { name: "onAdd", type: "(files: File[]) => void", description: "Called with what was added." },
        { name: "onRemove", type: "(id: string) => void", description: "Called when the person removes it." },
        { name: "onRetry", type: "(id: string) => void", description: "Called when the person retries it." },
        { name: "hint", type: "string", default: '"Any file up to 25 MB"', description: "A short line under the control." },
        { name: "accept", type: "string", description: "" },
      ],
    },
  ],
} satisfies Doc
