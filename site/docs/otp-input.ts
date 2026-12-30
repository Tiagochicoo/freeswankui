import type { Doc } from "../doc-types"

export default {
  usage: `import { OtpInput } from "@/components/swank/otp-input"

<OtpInput label={label} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "OtpInput",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "length", type: "number", default: "6", description: "" },
        { name: "value", type: "string", description: "The current value." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new value." },
        { name: "onComplete", type: "(value: string) => void", description: "" },
        { name: "status", type: '"idle" | "error" | "verified"', default: '"idle"', description: "The current state." },
      ],
    },
  ],
} satisfies Doc
