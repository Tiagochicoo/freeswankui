import * as React from "react"

import { TwoFactorSetup } from "@/components/swank/blocks/two-factor-setup"

export default function Demo() {
  const [round, setRound] = React.useState(0)
  return (
    <TwoFactorSetup
      key={round}
      uri="otpauth://totp/Marmot:ana@example.com?secret=K7QX2MPLW4ZT9RBN&issuer=Marmot"
      secret="K7QX2MPLW4ZT9RBN"
      backupCodes={["4c2p-91xa", "77dm-k0re", "x3vn-5tq8", "b8ys-2hwj", "mm41-z6fu", "9rte-c7da"]}
      onVerify={async (code) => {
        await new Promise((done) => setTimeout(done, 700))
        return code !== "000000"
      }}
      onDone={() => setRound(round + 1)}
    />
  )
}
