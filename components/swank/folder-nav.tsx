"use client"

import * as React from "react"
import { ChevronsUpDown, FileText, Folder, FolderOpen, Plus, Search, X } from "lucide-react"

import { Collapse } from "@/components/swank/collapse"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { IconButton } from "@/components/swank/icon-button"
import { cn } from "@/lib/utils"

export type FolderNode = { id: string; label: string; icon?: React.ReactNode; count?: number; items?: FolderNode[] }

export function FolderNav({
  workspaces,
  workspace,
  onWorkspaceChange,
  links,
  tree,
  onTreeChange,
  active,
  onSelect,
  children,
  className,
}: {
  workspaces: { name: string; note: string; mark: React.ReactNode; tint: string }[]
  workspace: string
  onWorkspaceChange: (name: string) => void
  links: FolderNode[]
  tree: FolderNode[]
  onTreeChange: (tree: FolderNode[]) => void
  active: string
  onSelect: (id: string) => void
  /** Sits at the bottom. */ children?: React.ReactNode
  className?: string
}) {
  const [query, setQuery] = React.useState("")
  const [shut, setShut] = React.useState<string[]>([])
  const [adding, setAdding] = React.useState<string>()
  // Enter and leaving the field both save, so only the first one counts.
  const saved = React.useRef(false)
  const here = workspaces.find((item) => item.name === workspace) ?? workspaces[0]
  const text = query.trim().toLowerCase()
  const keep = (nodes: FolderNode[]): FolderNode[] =>
    nodes.flatMap((node) => {
      if (node.label.toLowerCase().includes(text)) return [node]
      const items = keep(node.items ?? [])
      return items.length ? [{ ...node, items }] : []
    })
  const insert = (nodes: FolderNode[], into: string, node: FolderNode): FolderNode[] =>
    nodes.map((item) =>
      item.id === into ? { ...item, items: [...(item.items ?? []), node] } : { ...item, items: item.items && insert(item.items, into, node) }
    )
  const save = (into: string, name: string) => {
    if (saved.current) return
    saved.current = true
    setAdding(undefined)
    const label = name.trim()
    if (!label) return
    const id = `${into}-${Date.now().toString(36)}`
    onTreeChange(insert(tree, into, { id, label }))
    onSelect(id)
  }
  const mark = (label: string) => {
    const at = text ? label.toLowerCase().indexOf(text) : -1
    return at < 0 ? (
      label
    ) : (
      <>
        {label.slice(0, at)}
        <mark className="rounded-xs bg-amber-300/60 text-inherit dark:bg-amber-400/35">{label.slice(at, at + text.length)}</mark>
        {label.slice(at + text.length)}
      </>
    )
  }
  const row = (node: FolderNode, depth: number): React.ReactNode => {
    const folder = !!node.items
    const open = !!text || !shut.includes(node.id)
    return (
      <li key={node.id}>
        <div
          className={cn(
            "group/row relative flex h-8 items-center rounded-lg pointer-coarse:h-10 transition-colors",
            active === node.id ? "bg-foreground/8 font-medium" : "hover:bg-foreground/5"
          )}
          style={{ paddingLeft: depth * 14 }}
        >
          <button
            type="button"
            aria-current={active === node.id ? "page" : undefined}
            aria-expanded={folder ? open : undefined}
            onClick={() => (folder ? setShut(open ? [...shut, node.id] : shut.filter((id) => id !== node.id)) : onSelect(node.id))}
            className="flex h-full min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-lg px-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4 [&_svg]:shrink-0"
          >
            <span className="flex text-muted-foreground">{node.icon ?? (folder ? open ? <FolderOpen /> : <Folder /> : <FileText />)}</span>
            <span className="truncate">{mark(node.label)}</span>
          </button>
          {node.count !== undefined && (
            <span
              className={cn(
                "px-2 text-xs text-muted-foreground tabular-nums",
                folder && "group-hover/row:invisible group-has-[button:focus-visible]/row:invisible pointer-coarse:mr-8 pointer-coarse:visible!"
              )}
            >
              {node.count}
            </span>
          )}
          {folder && !text && (
            <IconButton
              small
              label={`Add to ${node.label}`}
              onClick={() => {
                saved.current = false
                setAdding(node.id)
                setShut(shut.filter((id) => id !== node.id))
              }}
              className="absolute inset-y-0 right-1 my-auto opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100 group-has-[button:focus-visible]/row:opacity-100 pointer-coarse:opacity-100"
            >
              <Plus />
            </IconButton>
          )}
        </div>
        {folder && (
          <Collapse open={open}>
            <ul className="relative">
              {depth < 3 && <span aria-hidden className="absolute inset-y-1 w-px bg-border" style={{ left: depth * 14 + 15 }} />}
              {node.items!.map((item) => row(item, depth + 1))}
              {adding === node.id && (
                <li style={{ paddingLeft: (depth + 1) * 14 }}>
                  <form
                    onSubmit={(event) => {
                      event.preventDefault()
                      save(node.id, String(new FormData(event.currentTarget).get("name")))
                    }}
                    className="flex h-8 items-center gap-2 px-2"
                  >
                    <FileText aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                    <input
                      autoFocus
                      name="name"
                      aria-label={`New item in ${node.label}`}
                      placeholder="Name it"
                      onKeyDown={(event) => {
                        if (event.key !== "Escape") return
                        saved.current = true
                        setAdding(undefined)
                      }}
                      onBlur={(event) => save(node.id, event.target.value)}
                      className="h-6.5 min-w-0 flex-1 rounded-md bg-background px-1.5 ring-2 ring-brand-600 outline-none pointer-coarse:text-base dark:ring-brand-500"
                    />
                  </form>
                </li>
              )}
              {!node.items!.length && adding !== node.id && (
                <li className="flex h-8 items-center text-xs text-muted-foreground" style={{ paddingLeft: (depth + 1) * 14 + 8 }}>
                  Empty
                </li>
              )}
            </ul>
          </Collapse>
        )}
      </li>
    )
  }
  const shownLinks = keep(links)
  const shownTree = keep(tree)
  return (
    <aside
      aria-label="Workspace"
      className={cn("flex h-150 w-66 flex-col rounded-3xl bg-sidebar p-2.5 text-[13px] text-sidebar-foreground ring-1 ring-border/70", className)}
    >
      <DropdownMenu
        label="Switch workspace"
        className="w-full"
        trigger={
          <span className="flex w-full min-w-0 items-center gap-2.5 text-left">
            <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-b from-white/25 to-white/0 text-white shadow-[0_1px_2px_rgb(0_0_0/0.2)] [&_svg]:size-4.5", here.tint)}>
              {here.mark}
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate font-semibold text-foreground">{here.name}</span>
              <span className="block truncate text-xs font-normal text-muted-foreground">{here.note}</span>
            </span>
            <ChevronsUpDown className="size-4 text-muted-foreground" />
          </span>
        }
        triggerProps={{ variant: "ghost", className: "h-12 w-full px-2" }}
        items={workspaces.map((item) => ({ label: item.name, checked: item.name === here.name, onSelect: () => onWorkspaceChange(item.name) }))}
      />
      <label className="mt-1.5 flex h-8.5 shrink-0 items-center gap-2 rounded-xl bg-background px-2.5 ring-1 ring-border/70 focus-within:ring-2 focus-within:ring-ring">
        <Search aria-hidden className="size-4 text-muted-foreground" />
        <input
          type="search"
          aria-label="Filter"
          placeholder="Filter"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("")
          }}
          className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground pointer-coarse:text-base [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear filter"
            onClick={() => setQuery("")}
            className="relative cursor-pointer rounded-sm text-muted-foreground outline-none after:absolute after:-inset-2.5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X aria-hidden className="size-3.5" />
          </button>
        )}
      </label>
      <nav aria-label="Pages" className="-mx-1 mt-1 min-h-0 flex-1 overflow-y-auto px-1 py-2 [scrollbar-width:none] [mask-image:linear-gradient(transparent,#000_10px,#000_calc(100%-18px),transparent)]">
        <ul>{shownLinks.map((node) => row(node, 0))}</ul>
        {shownTree.length > 0 && <p className="mt-4 mb-1 px-2 text-xs text-muted-foreground">Folders</p>}
        <ul>{shownTree.map((node) => row(node, 0))}</ul>
        {!shownLinks.length && !shownTree.length && <p className="py-10 text-center text-muted-foreground">Nothing called "{query}"</p>}
      </nav>
      {children && <div className="pt-1">{children}</div>}
    </aside>
  )
}
