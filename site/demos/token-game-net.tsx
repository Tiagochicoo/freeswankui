import * as React from "react"
import { RotateCcw } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { TokenGameNet } from "@/components/swank/token-game-net"

const first = { a: 3, b: 1 }
export default function Demo() {
  const [tokens, setTokens] = React.useState<Record<string, number>>(first)
  return (
    <div className="w-full max-w-3xl">
      <TokenGameNet
        tokens={tokens}
        onTokensChange={setTokens}
        places={[
          { id: "a", label: "Requests", x: 4, y: 4 },
          { id: "b", label: "Free agent", x: 180, y: 130 },
          { id: "c", label: "In progress", x: 330, y: 4 },
          { id: "d", label: "Drafts", x: 590, y: 100 },
          { id: "e", label: "Sent", x: 830, y: 4 },
        ]}
        steps={[
          { id: "s", label: "Start", x: 164, y: 4, takes: ["a", "b"], gives: ["c"] },
          { id: "w", label: "Finish", x: 430, y: 100, takes: ["c"], gives: ["b", "d"] },
          { id: "p", label: "Approve", x: 660, y: 4, takes: ["d"], gives: ["e"] },
        ]}
      />
      <div className="mt-2 flex justify-center">
        <SwankButton size="sm" variant="ghost" onClick={() => setTokens(first)}>
          <RotateCcw />
          Start over
        </SwankButton>
      </div>
    </div>
  )
}
