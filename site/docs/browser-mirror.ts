import type { Doc } from "../doc-types"

export default {
  usage: `import { BrowserMirror } from "@/components/swank/browser-mirror"

<BrowserMirror agent={agent} address={address} title={title} fields={fields} steps={steps} />`,
  api: [
    {
      component: "BrowserMirror",
      props: [
        { name: "agent", type: "string", description: "Required." },
        { name: "address", type: "string", description: "Required." },
        { name: "title", type: "string", description: "The heading." },
        { name: "fields", type: "string[]", description: "Required." },
        { name: "steps", type: "ComputerStep[]", description: "The steps, in order." },
        { name: "button", type: "string", default: '"Submit"', description: "" },
      ],
    },
  ],
} satisfies Doc
