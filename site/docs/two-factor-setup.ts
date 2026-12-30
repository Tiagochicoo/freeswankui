import type { Doc } from "../doc-types"

export default {
  usage: `import { TwoFactorSetup } from "@/components/swank/blocks/two-factor-setup"

<TwoFactorSetup uri={uri} secret={secret} backupCodes={backupCodes} onVerify={onVerify} onDone={onDone} />`,
  api: [
    {
      component: "TwoFactorSetup",
      props: [
        {
          name: "uri",
          type: "string",
          description: "The otpauth:// address from your server. It holds the secret, so make it there and send it once.",
        },
        { name: "secret", type: "string", description: "The same secret as text, for people who can't scan." },
        { name: "backupCodes", type: "string[]", description: "Codes that work once each when the phone is lost." },
        { name: "onVerify", type: "(code: string) => Promise<boolean>", description: "Checks the six digits on your server." },
        { name: "onDone", type: "() => void", description: "Required." },
      ],
    },
  ],
} satisfies Doc
