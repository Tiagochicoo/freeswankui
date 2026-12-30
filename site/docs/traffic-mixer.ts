import type { Doc } from "../doc-types"

export default {
  usage: `import { TrafficMixer } from "@/components/swank/traffic-mixer"

<TrafficMixer requests={840} models={[{ name: "Deep", price: 310, quality: 96, ms: 1400 }]} />`,
  api: [
    {
      component: "TrafficMixer",
      props: [
        { name: "models", type: "RouterModel[]", description: "Each has a name, a price in cents per thousand requests, a quality from 0 to 100 and the ms before the first word." },
        { name: "requests", type: "number", description: "Requests a minute." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
} satisfies Doc
