import * as React from "react"
import { Soup } from "lucide-react"

import { QrCode } from "@/components/swank/qr-code"
import { TextField } from "@/components/swank/text-field"

export default function Demo() {
  const [link, setLink] = React.useState("https://example.com/table/12")
  return (
    <div className="flex w-full max-w-md flex-wrap items-center justify-center gap-7">
      <QrCode
        value={link || " "}
        label="Link to the menu of table 12"
        size={184}
        downloads
        color="#1e1b4b"
        logo={
          <span className="flex size-full items-center justify-center rounded-[26%] bg-indigo-950 text-white">
            <Soup className="size-3/5" />
          </span>
        }
      />
      <div className="min-w-48 flex-1">
        <TextField label="Link" value={link} onValueChange={setLink} hint="The code changes while you type." />
      </div>
    </div>
  )
}
