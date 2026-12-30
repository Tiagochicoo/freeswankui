import * as React from "react"

import { EmojiPicker } from "@/components/swank/emoji-picker"

export default function Demo() {
  const [used, setUsed] = React.useState(["🎉", "☕", "🙏", "🚀"])
  return <EmojiPicker recent={used} onSelect={(emoji) => setUsed([emoji, ...used.filter((one) => one !== emoji)].slice(0, 8))} />
}
