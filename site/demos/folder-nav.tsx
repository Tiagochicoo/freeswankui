import * as React from "react"
import { Droplets, MoonStar, Sun, Sunset, Users } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { FolderNav, type FolderNode } from "@/components/swank/folder-nav"

export default function Demo() {
  const [workspace, setWorkspace] = React.useState("Night Garden")
  const [active, setActive] = React.useState("moon")
  const [tree, setTree] = React.useState<FolderNode[]>([
    {
      id: "beds",
      label: "Beds",
      count: 3,
      items: [
        { id: "moon", label: "Moonflower" },
        { id: "jas", label: "Jasmine wall" },
        { id: "seed", label: "Seedlings", items: [{ id: "tob", label: "Tobacco plant" }] },
      ],
    },
    {
      id: "visits",
      label: "Visits",
      count: 2,
      items: [
        { id: "bats", label: "Bat evening" },
        { id: "school", label: "School class" },
      ],
    },
  ])
  return (
    <FolderNav
      workspaces={[
        { name: "Night Garden", note: "14 people", mark: <MoonStar />, tint: "bg-indigo-600" },
        { name: "Day Garden", note: "31 people", mark: <Sun />, tint: "bg-amber-600" },
      ]}
      workspace={workspace}
      onWorkspaceChange={setWorkspace}
      active={active}
      onSelect={setActive}
      tree={tree}
      onTreeChange={setTree}
      links={[
        { id: "today", label: "Tonight", icon: <Sunset />, count: 4 },
        { id: "tasks", label: "Watering", icon: <Droplets /> },
        { id: "people", label: "People", icon: <Users /> },
      ]}
    >
      <div className="rounded-2xl bg-background p-3 ring-1 ring-border/70">
        <p className="font-medium">3 beds left on this plan</p>
        <span aria-hidden className="mt-2 block h-1.5 overflow-hidden rounded-full bg-foreground/8">
          <span className="block h-full w-7/10 rounded-full bg-indigo-600 dark:bg-indigo-500" />
        </span>
        <SwankButton size="sm" className="mt-3 w-full">
          Add more beds
        </SwankButton>
      </div>
    </FolderNav>
  )
}
