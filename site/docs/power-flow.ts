import type { Doc } from "../doc-types"

export default {
  usage: `import { PowerFlow } from "@/components/swank/power-flow"

<PowerFlow solar={solar} home={home} />`,
  api: [
    {
      component: "PowerFlow",
      props: [
        { name: "solar", type: "number", description: "What the solar panels make, in kilowatts." },
        { name: "home", type: "number", description: "What the home uses, without the car." },
        { name: "car", type: "number", description: "What the car charger uses. Leave out when there is no charger." },
        { name: "battery", type: "{", description: "Leave out when there is none." },
      ],
    },
  ],
} satisfies Doc
