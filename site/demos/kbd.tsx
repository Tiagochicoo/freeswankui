import { Kbd } from "@/components/swank/kbd"
import { Panel, PanelFooter, PanelHeader } from "@/components/swank/panel"

const shortcuts = [
  ["Search everything", "mod+k"],
  ["Send the reply", "mod+enter"],
  ["Undo the last change", "mod+shift+z"],
  ["New issue", "c"],
  ["Next item", "down"],
]

export default function Demo() {
  return (
    <Panel className="w-full max-w-sm">
      <PanelHeader title="Keyboard shortcuts" description="They work anywhere in the app" />
      <ul className="border-t border-border/70 px-4 py-1.5 text-[13px]">
        {shortcuts.map(([label, keys]) => (
          <li key={label} className="flex h-10 items-center justify-between">
            {label}
            <Kbd split keys={keys} />
          </li>
        ))}
      </ul>
      <PanelFooter>
        <span>
          Press <Kbd keys="esc" className="mx-0.5" /> to close this
        </span>
      </PanelFooter>
    </Panel>
  )
}
