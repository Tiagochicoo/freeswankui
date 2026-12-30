import type { Doc } from "../doc-types"

export default {
  usage: `import { BrowserMirror } from "@/components/swank/browser-mirror"

<BrowserMirror agent={agent} address={address} title={title} fields={fields} steps={steps} />`,
  api: [
    {
      component: "BrowserMirror",
      props: [
        { name: "agent", type: "string", description: "The agent that uses the page." },
        { name: "address", type: "string", description: "The address in the bar." },
        { name: "title", type: "string", description: "The heading." },
        { name: "fields", type: "string[]", description: "Labels of the fields on the page, from top to bottom." },
        { name: "steps", type: "ComputerStep[]", description: "The steps, in order." },
        { name: "button", type: "string", default: '"Submit"', description: "The words on the button of the page." },
      ],
    },
  ],
} satisfies Doc
