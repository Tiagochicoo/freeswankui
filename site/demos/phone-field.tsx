import * as React from "react"

import { isPhoneComplete, PhoneField } from "@/components/swank/phone-field"

export default function Demo() {
  const [mobile, setMobile] = React.useState("+351912345678")
  const [backup, setBackup] = React.useState("")
  return (
    <div className="w-full max-w-xs space-y-4">
      <PhoneField label="Mobile" value={mobile} onValueChange={setMobile} hint="We text you when your table is ready." />
      <PhoneField
        label="Second number"
        optional
        value={backup}
        onValueChange={setBackup}
        defaultCountry="GB"
        error={backup && !isPhoneComplete(backup) ? "This number is too short." : undefined}
      />
    </div>
  )
}
