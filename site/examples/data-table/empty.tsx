import { SwankButton } from "@/components/swank/button"
import { DataTable } from "@/components/swank/data-table"

export default function Example() {
  return (
    <DataTable<{ name: string }>
      className="w-full"
      label="Members"
      noun="members"
      rows={[]}
      getRowId={(row) => row.name}
      getRowLabel={(row) => row.name}
      selected={new Set()}
      onSelectedChange={() => {}}
      columns={[{ id: "name", header: "Name", cell: (row) => row.name }, { id: "role", header: "Role", cell: () => null }]}
      empty={<div className="space-y-3"><p>Nobody has joined yet.</p><SwankButton size="sm">Invite people</SwankButton></div>}
    />
  )
}
