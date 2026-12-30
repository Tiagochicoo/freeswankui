import type { Doc } from "../doc-types"

export default {
  usage: `import { DesignedForm } from "@/components/swank/blocks/form-designer"

<DesignedForm value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "DesignedForm",
      props: [
        { name: "value", type: "FormDesign", description: "The current value." },
        { name: "onValueChange", type: "(value: FormDesign) => void", description: "Called with the new value." },
        {
          name: "onTry",
          type: "(answers: Record<string, string>) => void",
          description: "Called with the answers by question id when someone sends the form in the preview.",
        },
      ],
    },
  ],
} satisfies Doc
