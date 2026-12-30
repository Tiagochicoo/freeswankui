import * as React from "react"

import { AgentSteps } from "@/components/swank/agent-steps"
import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"
import { AvatarStack, SwankAvatar } from "@/components/swank/avatar"
import { BarChart } from "@/components/swank/bar-chart"
import { SwankButton } from "@/components/swank/button"
import { ChatMessage } from "@/components/swank/chat-message"
import { ChoiceCard } from "@/components/swank/choice-card"
import { DataTable } from "@/components/swank/data-table"
import { MenuSelect } from "@/components/swank/menu-select"
import { AgentChat } from "@/components/swank/pages/agent-chat"
import { AuditLog } from "@/components/swank/pages/audit-log"
import { FinanceOverview } from "@/components/swank/pages/finance-overview"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Sparkline } from "@/components/swank/sparkline"
import { StatCard, StatGroup } from "@/components/swank/stat-card"
import { StatusPill } from "@/components/swank/status-pill"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { TickProgress } from "@/components/swank/tick-progress"
import { Folder, House, Settings, Sparkles } from "lucide-react"

export const pages: Record<string, React.ComponentType> = {
  "finance-overview": FinanceOverview,
  "audit-log": AuditLog,
  "agent-chat": AgentChat,
}

const plans = [
  { name: "Starter", seats: 3, price: 0 },
  { name: "Team", seats: 20, price: 48 },
  { name: "Studio", seats: 60, price: 120 },
]

export const demos: Record<string, React.ComponentType> = {
  "app-shell": function Demo() {
    const [active, setActive] = React.useState("Home")
    return (
      <AppShell
        className="h-80 w-full rounded-xl ring-1 ring-border"
        sidebar={<AppSidebar workspace={{ name: "Acme", mark: <Sparkles /> }} active={active} onSelect={setActive} sections={[{ items: [{ label: "Home", icon: House }, { label: "Projects", icon: Folder, items: [{ label: "Website" }, { label: "Mobile app" }] }, { label: "Settings", icon: Settings }] }]} user={{ name: "Mina Okoye", detail: "Owner" }} />}
        title={<Breadcrumb items={["Acme", active]} />}
      >
        <p className="p-6 text-muted-foreground">Page content</p>
      </AppShell>
    )
  },
  "data-table": function Demo() {
    const [selected, setSelected] = React.useState<Set<string>>(new Set())
    return (
      <DataTable
        className="w-full"
        label="Plans"
        noun="plans"
        rows={plans}
        getRowId={(row) => row.name}
        getRowLabel={(row) => row.name}
        selected={selected}
        onSelectedChange={setSelected}
        columns={[
          { id: "name", header: "Plan", cell: (row) => row.name, sortValue: (row) => row.name },
          { id: "seats", header: "Seats", cell: (row) => row.seats, sortValue: (row) => row.seats },
          { id: "price", header: "Price", cell: (row) => `$${row.price}`, sortValue: (row) => row.price },
        ]}
      />
    )
  },
  "bar-chart": () => (
    <BarChart
      title="Visits by day"
      primaryLabel="This week"
      secondaryLabel="Last week"
      data={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label, i) => ({ label, primary: [32, 41, 38, 52, 47, 28, 60][i], secondary: [28, 35, 40, 44, 39, 30, 42][i] }))}
    />
  ),
  "stat-card": () => (
    <StatGroup className="w-full">
      <StatCard label="Revenue" value="$48,210.50" change={8.2} comparison="vs. last month" trend={[3, 4, 4, 6, 5, 8]} />
      <StatCard label="Refunds" value="$1,204.00" change={3.1} comparison="vs. last month" trend={[2, 3, 2, 4, 4, 5]} invert />
    </StatGroup>
  ),
  sparkline: () => <Sparkline label="Rising trend" values={[3, 5, 4, 7, 6, 9, 8, 12]} className="h-12 w-40" />,
  "tick-progress": () => <TickProgress value={64} label="Upload" className="max-w-sm" />,
  panel: () => (
    <Panel className="w-full max-w-sm">
      <PanelHeader title="Storage" description="12 GB of 50 GB used" action={<SwankButton size="sm">Manage</SwankButton>} />
    </Panel>
  ),
  "agent-steps": () => <AgentSteps summary="Worked for 12s" completed={2} steps={[{ label: "Read the brief" }, { label: "Searched the docs", sources: ["Guide", "Changelog"] }, { label: "Writing a draft" }]} />,
  "choice-card": () => <ChoiceCard className="w-full max-w-md" question="Where should this go?" onSubmit={() => {}} choices={[{ value: "a", label: "Staging", description: "Safe to try." }, { value: "b", label: "Production", description: "Live for everyone." }]} />,
  "chat-message": () => (
    <div className="w-full max-w-md space-y-4">
      <ChatMessage from="user">Can you shorten the intro?</ChatMessage>
      <ChatMessage from="assistant" copyText="Done. It is now two sentences."><p>Done. It is now two sentences.</p></ChatMessage>
    </div>
  ),
  "prompt-composer": () => <PromptComposer className="w-full max-w-md" onSend={() => {}} />,
  "menu-select": function Demo() {
    const [value, setValue] = React.useState("This week")
    return <MenuSelect label="Range" options={["Today", "This week", "This month"]} value={value} onValueChange={setValue} />
  },
  "segmented-control": function Demo() {
    const [value, setValue] = React.useState("Week")
    return <SegmentedControl label="View" options={["Day", "Week", "Month"]} value={value} onValueChange={setValue} />
  },
  "status-pill": () => (
    <div className="flex flex-wrap justify-center gap-2">
      {(["success", "warning", "danger", "info", "neutral"] as const).map((tone) => (
        <React.Fragment key={tone}>
          <StatusPill tone={tone} className="capitalize">{tone}</StatusPill>
          <StatusPill tone={tone} appearance="tint" className="capitalize">{tone}</StatusPill>
        </React.Fragment>
      ))}
    </div>
  ),
  avatar: () => <div className="flex items-center gap-6"><SwankAvatar name="Mina Okoye" className="size-10 text-sm" /><AvatarStack names={["Ana Beck", "Omar Haddad", "Julia Stone", "Kenji Mori"]} /></div>,
  button: () => <div className="flex flex-wrap justify-center gap-2">{(["primary", "outline", "secondary", "ghost"] as const).map((v) => <SwankButton key={v} variant={v} className="capitalize">{v}</SwankButton>)}</div>,
  "theme-toggle": () => <ThemeToggle />,
}
