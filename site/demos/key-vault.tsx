import * as React from "react"

import { KeyVault, type VaultKey } from "@/components/swank/blocks/key-vault"

export default function Demo() {
  const [keys, setKeys] = React.useState<VaultKey[]>([
    { id: "1", name: "Weather station", tail: "9fk2", scopes: ["Read"], made: "in March", used: "a minute ago" },
    { id: "2", name: "Print server", tail: "x7bd", scopes: ["Read", "Write"], made: "in January", used: "on Friday" },
    { id: "3", name: "Old laptop", tail: "m0qe", scopes: ["Read", "Write", "Delete"], made: "last year" },
  ])
  return (
    <KeyVault
      keys={keys}
      onKeysChange={setKeys}
      scopes={["Read", "Write", "Delete", "Invite people"]}
      create={async () => {
        await new Promise((done) => setTimeout(done, 600))
        return `demo_${Array.from({ length: 28 }, () => "abcdefghjkmnpqrstuvwxyz23456789"[Math.floor(Math.random() * 31)]).join("")}`
      }}
    />
  )
}
