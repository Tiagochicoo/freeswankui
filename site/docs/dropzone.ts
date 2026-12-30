import type { Doc } from "../doc-types"

export default {
  usage: `import { Dropzone } from "@/components/swank/dropzone"

<Dropzone files={files} accept=".pdf, image/*" onAdd={upload} onRemove={remove} onRetry={retry} />`,
  api: [
    {
      component: "Dropzone",
      props: [
        { name: "files", type: "{ id: string; name: string; size: number; progress: number; error?: string }[]", description: "The rows under the drop area. Progress goes from 0 to 100." },
        { name: "onAdd", type: "(files: File[]) => void", description: "Called with the new files. Start the upload here." },
        { name: "onRemove", type: "(id: string) => void", description: "Called by the cross on a row." },
        { name: "onRetry", type: "(id: string) => void", description: "Adds a retry button to rows with an error." },
        { name: "hint", type: "string", default: `"Any file up to 25 MB"`, description: "The second line in the drop area." },
        { name: "accept", type: "string", description: "The list a file input takes. Dropped files are checked too." },
        { name: "multiple", type: "boolean", default: "true", description: "Allows more than one file." },
        { name: "disabled", type: "boolean", description: "Turns the control off." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Open the file dialog." },
  ],
} satisfies Doc
