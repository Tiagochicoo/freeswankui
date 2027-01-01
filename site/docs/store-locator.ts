import type { Doc } from "../doc-types"

export default {
  usage: `import { StoreLocator } from "@/components/swank/store-locator"

<StoreLocator stores={stores} onValueChange={onValueChange} now={now} />`,
  api: [
    {
      component: "StoreLocator",
      props: [
        { name: "stores", type: "StorePlace[]", description: "Required." },
        { name: "value", type: "string", description: "The id of the chosen shop." },
        { name: "onValueChange", type: "(value?: string) => void", description: "Called with the new value." },
        { name: "now", type: "Date", description: "Used to tell what is open." },
        { name: "you", type: "{ x: number; y: number }", description: "Where the visitor is, in percent of the map." },
        {
          name: "onDirections",
          type: "(store: StorePlace) => void",
          description: "Called from the button on a shop, to open a route in a maps app.",
        },
        { name: "map", type: "React.ReactNode", description: "Your own map picture. A drawn town is shown when it is left out." },
      ],
    },
  ],
} satisfies Doc
