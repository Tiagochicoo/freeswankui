import * as React from "react"
import { BookOpen, FlaskConical, PenLine, ShieldCheck } from "lucide-react"

import { TipsPanel } from "@/components/swank/tips-panel"

export default function Demo() {
  const [taken, setTaken] = React.useState(["a"])
  return (
    <TipsPanel
      title="Get more from your agent"
      taken={taken}
      onTake={(id) => setTaken([...taken, id])}
      tips={[
        { id: "a", title: "Give it context", body: "Upload your help pages.", icon: <BookOpen />, action: "Upload" },
        { id: "b", title: "Set the tone", body: "Pick how it writes to people.", icon: <PenLine />, action: "Choose a tone" },
        { id: "c", title: "Set limits", body: "Decide what needs your OK.", icon: <ShieldCheck />, action: "Open rules" },
        { id: "d", title: "Test it first", body: "Try ten past tickets.", icon: <FlaskConical />, action: "Run a test" },
      ]}
    />
  )
}
