import { AvatarStack, SwankAvatar } from "@/components/swank/avatar"
import { Panel, PanelHeader } from "@/components/swank/panel"

const people = [
  { name: "Ana Beck", note: "Reviewing the summer menu", status: "online" },
  { name: "Omar Haddad", note: "In a call until 15:30", status: "busy" },
  { name: "Julia Stone", note: "Back in ten minutes", status: "away" },
] as const

export default function Demo() {
  return (
    <Panel className="w-full max-w-sm">
      <PanelHeader title="Kitchen team" action={<AvatarStack names={["Ana Beck", "Omar Haddad", "Julia Stone", "Kenji Mori", "Lea Roth", "Sam Diaz"]} />} />
      <ul className="space-y-3.5 border-t border-border/70 p-4">
        {people.map((person) => (
          <li key={person.name} className="flex items-center gap-3 text-[13px] leading-[18px]">
            <SwankAvatar name={person.name} status={person.status} className="size-8" />
            <div><div className="font-medium">{person.name}</div><div className="text-muted-foreground">{person.note}</div></div>
          </li>
        ))}
        <li className="flex items-center gap-3 text-[13px] leading-[18px]">
          <SwankAvatar name="Harbor Bakery" shape="square" className="size-8" />
          <div><div className="font-medium">Harbor Bakery</div><div className="text-muted-foreground">Workspace, 18 members</div></div>
        </li>
      </ul>
    </Panel>
  )
}
