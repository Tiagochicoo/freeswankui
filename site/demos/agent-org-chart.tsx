import { AgentOrgChart } from "@/components/swank/agent-org-chart"

export default function Demo() {
  return (
    <AgentOrgChart
      className="max-w-4xl"
      members={[
        { id: "1", name: "Ines Duarte", role: "Owner" },
        { id: "2", name: "Mina Okoye", role: "Shop", boss: "1" },
        { id: "3", name: "Omar Haddad", role: "Money", boss: "1" },
        { id: "4", name: "Relay", role: "Customer mail", boss: "2", agent: true, asks: "may I refund $86?" },
        { id: "5", name: "Quill", role: "Posts and menus", boss: "2", agent: true },
        { id: "6", name: "Tally", role: "Invoices", boss: "3", agent: true },
        { id: "7", name: "Ledger", role: "Reports", boss: "3", agent: true },
      ]}
    />
  )
}
