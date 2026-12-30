import type { Doc } from "../doc-types"

export default {
  usage: `import { VitalSigns } from "@/components/swank/vital-signs"

<VitalSigns heart={heart} oxygen={oxygen} breathing={breathing} pressure={pressure} temperature={temperature} limits={limits} />`,
  api: [
    {
      component: "VitalSigns",
      props: [
        { name: "heart", type: "number", description: "Heartbeats a minute. Also sets the pace of the traces." },
        { name: "oxygen", type: "number", description: "Oxygen in the blood, in percent." },
        { name: "breathing", type: "number", description: "Breaths a minute." },
        { name: "pressure", type: "[upper: number, lower: number]", description: "Blood pressure, upper and lower." },
        { name: "temperature", type: "number", description: "In degrees Celsius." },
        {
          name: "limits",
          type: "VitalLimits",
          description: "The range each value may move in before it is flagged. For blood pressure it applies to the upper number.",
        },
        { name: "onLimitsChange", type: "(limits: VitalLimits) => void", description: "Shows a button on each number to change its limits." },
        { name: "title", type: "string", description: "The name on top, such as a bed." },
      ],
    },
  ],
} satisfies Doc
