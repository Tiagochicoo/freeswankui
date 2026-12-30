import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { RichTextEditor } from "@/components/swank/rich-text-editor"

const letter = `<h2>Saturday at the pottery</h2><p>We open at ten. The kiln was <strong>fired on Thursday</strong>, so last week's bowls are ready to glaze.</p><ul><li>Bring an apron you don't mind staining</li><li>Leave rings and watches at home</li></ul><blockquote>Clay remembers how you treat it.</blockquote><p>Can't make it? <a href="mailto:hello@example.com">Tell us</a> and we will keep your shelf.</p>`

export default function Demo() {
  const [html, setHtml] = React.useState(letter)
  const [sent, setSent] = React.useState(false)
  return (
    <RichTextEditor
      label="Message to the class"
      className="max-w-xl"
      defaultValue={letter}
      onValueChange={(next) => {
        setHtml(next)
        setSent(false)
      }}
      footer={
        <SwankButton size="sm" variant="primary" disabled={!html || sent} onClick={() => setSent(true)}>
          {sent ? "Sent" : "Send to 14 people"}
        </SwankButton>
      }
    />
  )
}
