import type { Doc } from "../doc-types"

export default {
  usage: `import { OtpInput } from "@/components/swank/otp-input"

<OtpInput label="Verification code" value={code} onValueChange={setCode} status={status} onComplete={check} />`,
  api: [
    {
      component: "OtpInput",
      props: [
        { name: "label", type: "string", description: "Names the field for screen readers." },
        { name: "length", type: "number", default: "6", description: "The number of digits." },
        { name: "value", type: "string", description: "What is typed so far." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with digits only." },
        { name: "onComplete", type: "(value: string) => void", description: "Called when the last digit is in." },
        { name: "status", type: `"idle" | "error" | "verified"`, default: `"idle"`, description: "An error shakes once. Verified replaces the boxes." },
        { name: "autoFocus", type: "boolean", description: "Starts with the caret in the first box." },
        { name: "disabled", type: "boolean", description: "Turns the control off." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "0 to 9", action: "Fills the next box. Pasting fills them all." },
    { keys: "Backspace", action: "Clears the last box." },
  ],
} satisfies Doc
