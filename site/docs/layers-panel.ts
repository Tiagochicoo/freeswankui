import type { Doc } from "../doc-types"

export default {
  usage: `import { LayersPanel } from "@/components/swank/layers-panel"

<LayersPanel layers={layers} onLayersChange={onLayersChange} />`,
  api: [
    {
      component: "LayersPanel",
      props: [
        { name: "label", type: "string", default: '"Layers"', description: "The accessible name, shown when the component has a visible label." },
        { name: "layers", type: "Layer[]", description: "The front layer first. Give a layer a depth to set it in under a group." },
        { name: "onLayersChange", type: "(layers: Layer[]) => void", description: "Required." },
        { name: "selected", type: "string[]", description: "The selected item." },
        { name: "onSelect", type: "(id: string, add: boolean) => void", description: "Called with the item the person picks." },
        { name: "onRemove", type: "(id: string) => void", description: "Called when the person removes it." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow up or down", action: "Move between layers" },
    { keys: "Alt + Arrow up or down", action: "Change the order" },
    { keys: "F2", action: "Rename the layer" },
    { keys: "Delete", action: "Remove the layer" },
  ],
} satisfies Doc
