import type { Doc } from "../doc-types"

export default {
  usage: `import { ModelDownload } from "@/components/swank/model-download"

<ModelDownload
  name="Brook 8B"
  state="downloading"
  speed={0.42}
  layers={[
    { id: "a80f", size: 3.2, done: 0.6 },
    { id: "66b9", size: 1.4, done: 1 },
  ]}
  onCancel={() => stop()}
  onUse={() => start()}
/>`,
  api: [
    {
      component: "ModelDownload",
      props: [
        { name: "name", type: "string", description: "What the model is called." },
        { name: "layers", type: "ModelLayer[]", description: "The files it is made of. The bar and the time left are worked out from them." },
        { name: "speed", type: "number", description: "Gigabytes per second right now." },
        { name: "state", type: `"downloading" | "checking" | "loading" | "ready"`, description: "After the download the file is checked and loaded. Ready shows the button to use it." },
        { name: "onCancel", type: "() => void", description: "Runs when the download is stopped." },
        { name: "onUse", type: "() => void", description: "Runs when the finished model is picked." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "ModelLayer",
      props: [
        { name: "id", type: "string", description: "The short hash of the file." },
        { name: "size", type: "number", description: "Size in GB." },
        { name: "done", type: "number", description: "0 to 1." },
      ],
    },
  ],
} satisfies Doc
