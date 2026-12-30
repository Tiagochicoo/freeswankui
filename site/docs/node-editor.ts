import type { Doc } from "../doc-types"

export default {
  usage: `import { NodeEditor } from "@/components/swank/blocks/node-editor"

<NodeEditor kinds={kinds} defaultSteps={defaultSteps} defaultLinks={defaultLinks} />`,
  api: [
    {
      component: "NodeEditor",
      props: [
        { name: "label", type: "string", default: '"Flow"', description: "The accessible name, shown when the component has a visible label." },
        { name: "kinds", type: "StepKind[]", description: "Required." },
        { name: "defaultSteps", type: "EditorStep[]", description: "Required." },
        { name: "defaultLinks", type: "NodeLink[]", description: "Required." },
        { name: "onFlowChange", type: "(steps: EditorStep[], links: NodeLink[]) => void", description: "" },
      ],
    },
  ],
} satisfies Doc
