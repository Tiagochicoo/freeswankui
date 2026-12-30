import type { Doc } from "../doc-types"

export default {
  usage: `import { FieldMap } from "@/components/swank/field-map"

<FieldMap fields={fields} onValueChange={onValueChange} layer={layer} onLayerChange={onLayerChange} />`,
  api: [
    {
      component: "FieldMap",
      props: [
        { name: "fields", type: "FarmField[]", description: "The fields, with their shape and state." },
        { name: "value", type: "string", description: "The id of the chosen field." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new value." },
        { name: "layer", type: "FieldLayer", description: "What the colors stand for." },
        { name: "onLayerChange", type: "(layer: FieldLayer) => void", description: "Called with the layer someone picks." },
        { name: "onWater", type: "(field: FarmField) => void", description: "Adds a button that starts or stops watering." },
        { name: "children", type: "React.ReactNode", description: "Drawn under the fields in the same 100 by 70 box, such as a road or a pond." },
      ],
    },
  ],
} satisfies Doc
