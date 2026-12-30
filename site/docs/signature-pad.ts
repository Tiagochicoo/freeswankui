import type { Doc } from "../doc-types"

export default {
  usage: `import { SignaturePad } from "@/components/swank/signature-pad"

<SignaturePad onChange={(image) => setSignature(image)} />`,
  api: [
    {
      component: "SignaturePad",
      props: [
        { name: "onChange", type: "(image: string | null) => void", description: "A PNG as a data URL after each stroke, or null once it is empty." },
        { name: "label", type: "string", default: "\"Signature\"", description: "Names the pad for screen readers." },
        { name: "hint", type: "string", default: "\"Sign above the line\"", description: "Shown while it is empty." },
        { name: "defaultStrokes", type: "[number, number][][]", description: "Lines to begin with, each a list of [x, y] in pixels." },
        { name: "disabled", type: "boolean", default: "false", description: "Stops new ink and hides the tools." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
