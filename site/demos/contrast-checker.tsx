import * as React from "react"

import { ContrastChecker } from "@/components/swank/contrast-checker"

export default function Demo() {
  const [colors, setColors] = React.useState({ text: "#e0705a", background: "#fdf3e7" })
  return <ContrastChecker className="max-w-sm" {...colors} onColorsChange={setColors} />
}
