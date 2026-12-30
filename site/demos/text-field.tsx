import * as React from "react"
import { Search } from "lucide-react"

import { TextField } from "@/components/swank/text-field"

export default function Demo() {
  const [site, setSite] = React.useState("tallpine.example")
  const [password, setPassword] = React.useState("tidewater")
  const [search, setSearch] = React.useState("Invoices")
  return (
    <div className="w-full max-w-xs space-y-5">
      <TextField label="Website" prefix="https://" value={site} onValueChange={setSite} copyable />
      <TextField
        label="Password"
        type="password"
        value={password}
        onValueChange={setPassword}
        hint="At least 8 characters."
        error={password.length < 8 ? "Use at least 8 characters." : undefined}
      />
      <TextField label="Search" prefix={<Search />} value={search} onValueChange={setSearch} clearable />
    </div>
  )
}
