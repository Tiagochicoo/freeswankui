import * as React from "react"

import { MessageActions } from "@/components/swank/message-actions"

const answers = [
  "Bake the loaves at 230°C for 20 minutes with steam, then 20 more without it.",
  "Start hot at 230°C with steam for 20 minutes. Let the steam out and bake 20 minutes more, until the crust is deep brown.",
]
export default function Demo() {
  const [version, setVersion] = React.useState(1)
  const [list, setList] = React.useState(answers)
  return (
    <div className="w-full max-w-md">
      <p className="mb-2 min-h-12 text-sm leading-6">{list[version - 1]}</p>
      <MessageActions
        className="-ml-2"
        text={list[version - 1]}
        version={version}
        versions={list.length}
        onVersionChange={setVersion}
        onRegenerate={() => {
          setList([...list, answers[list.length % 2]])
          setVersion(list.length + 1)
        }}
      />
    </div>
  )
}
