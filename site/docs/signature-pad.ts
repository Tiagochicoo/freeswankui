import type { Doc } from "../doc-types"

export default {
  usage: `import { SignaturePad } from "@/components/swank/signature-pad"

<SignaturePad onChange={(image) => setSignature(image)} />`,
  api: [
    {
      component: "SignaturePad",
      props: [
        { name: "onChange", type: "(image: string | null) => void", description: "Gets the signature as a PNG data URL, or null when it is cleared." },
        { name: "label", type: "string", default: "\"Signature\"", description: "Names the pad for screen readers." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
