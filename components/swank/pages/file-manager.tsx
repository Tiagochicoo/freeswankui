"use client"

import * as React from "react"
import {
  ArrowUp,
  AudioLines,
  ChevronRight,
  Clapperboard,
  Ellipsis,
  FileText,
  Files,
  Folder,
  FolderInput,
  FolderOpen,
  FolderPlus,
  History,
  ImageIcon,
  Link2,
  Pencil,
  Play,
  RotateCcw,
  Search,
  Sheet,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react"

import { AppShell, AppSidebar, type NavSection } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Dialog } from "@/components/swank/dialog"
import { DropdownMenu, type MenuItem } from "@/components/swank/dropdown-menu"
import { EmptyState } from "@/components/swank/empty-state"
import { IconButton } from "@/components/swank/icon-button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { SideSheet } from "@/components/swank/side-sheet"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Kind = "folder" | "image" | "sound" | "video" | "text" | "sheet"
type Item = {
  id: string
  name: string
  kind: Kind
  parent: string
  bytes: number
  edited: number
  by: string
  star?: boolean
  tint?: string
  gone?: boolean
}

const look: Record<Kind, { label: string; icon: React.ReactNode; tone: Tone }> = {
  folder: { label: "Folder", icon: <Folder />, tone: "blue" },
  image: { label: "Photo", icon: <ImageIcon />, tone: "green" },
  sound: { label: "Sound", icon: <AudioLines />, tone: "violet" },
  video: { label: "Film", icon: <Clapperboard />, tone: "red" },
  text: { label: "Text", icon: <FileText />, tone: "gray" },
  sheet: { label: "Sheet", icon: <Sheet />, tone: "green" },
}
const mb = 1_000_000
const item = (id: string, name: string, kind: Kind, parent: string, size: number, edited: number, by: string, more: Partial<Item> = {}): Item => ({
  id,
  name,
  kind,
  parent,
  bytes: size * mb,
  edited,
  by,
  ...more,
})
const firstItems: Item[] = [
  item("talks", "Interviews", "folder", "", 0, 0, "Ana Beck"),
  item("places", "Location photos", "folder", "", 0, 1, "Tom Reed"),
  item("sound", "Sound library", "folder", "", 0, 6, "Ryo Tanabe"),
  item("paper", "Contracts", "folder", "", 0, 12, "Carla Pinto"),
  item("cut", "Rough cut 3.mov", "video", "", 2140, 0, "Ana Beck", { star: true, tint: "from-slate-700 to-amber-600" }),
  item("poster", "Poster idea.png", "image", "", 8.4, 1, "Leela Varma", { tint: "from-orange-400 to-rose-600" }),
  item("script", "Voice-over script.md", "text", "", 0.02, 2, "Ana Beck", { star: true }),
  item("money", "Budget.xlsx", "sheet", "", 0.6, 3, "Carla Pinto"),
  item("wind", "Wind on the dam.wav", "sound", "", 96, 5, "Ryo Tanabe"),
  item("credits", "Credits draft.md", "text", "", 0.01, 9, "Tom Reed"),
  item("keeper", "Lock keeper, part 1.mov", "video", "talks", 1320, 2, "Ana Beck", { tint: "from-sky-800 to-emerald-500" }),
  item("baker", "Baker at 4 am.mov", "video", "talks", 980, 4, "Tom Reed", { tint: "from-stone-900 to-orange-500" }),
  item("notes", "Questions to ask.md", "text", "talks", 0.01, 7, "Ana Beck"),
  item("old", "Unused", "folder", "talks", 0, 20, "Tom Reed"),
  item("fog", "Canal in fog.jpg", "image", "places", 12.1, 1, "Tom Reed", { tint: "from-zinc-300 to-slate-500" }),
  item("bridge", "Iron bridge.jpg", "image", "places", 10.8, 1, "Tom Reed", { tint: "from-indigo-400 to-rose-300", star: true }),
  item("mill", "Mill, east side.jpg", "image", "places", 14.2, 3, "Leela Varma", { tint: "from-lime-300 to-teal-700" }),
  item("roof", "Roof at dusk.jpg", "image", "places", 9.7, 3, "Leela Varma", { tint: "from-violet-900 to-amber-400" }),
  item("bell", "Lock bell.wav", "sound", "sound", 12, 6, "Ryo Tanabe"),
  item("rain", "Rain on tarp.wav", "sound", "sound", 41, 8, "Ryo Tanabe"),
  item("deal", "Music license.md", "text", "paper", 0.3, 12, "Carla Pinto"),
]
const sizeOf = (bytes: number) =>
  bytes >= 1000 * mb
    ? `${(bytes / 1000 / mb).toFixed(1)} GB`
    : bytes >= mb
      ? `${Math.round(bytes / mb)} MB`
      : `${Math.max(1, Math.round(bytes / 1000))} KB`
const agoOf = (days: number) => (days === 0 ? "Today" : days === 1 ? "Yesterday" : `${days} days ago`)
const kindOf = (file: File): Kind =>
  file.type.startsWith("image")
    ? "image"
    : file.type.startsWith("audio")
      ? "sound"
      : file.type.startsWith("video")
        ? "video"
        : /sheet|csv/.test(file.type)
          ? "sheet"
          : "text"
const count = (amount: number) => `${amount} ${amount === 1 ? "item" : "items"}`
type SortBy = "name" | "edited" | "bytes"

/** A stand-in for the real picture, sound or page. */
function Peek({ file, className }: { file: Item; className?: string }) {
  if (file.tint)
    return (
      <span aria-hidden className={cn("relative block overflow-hidden bg-linear-to-br", file.tint, className)}>
        <span className="absolute inset-x-0 bottom-0 h-2/5 bg-black/25 [clip-path:polygon(0_60%,30%_20%,55%_55%,80%_10%,100%_45%,100%_100%,0_100%)]" />
        {file.kind === "video" && <Play className="absolute inset-0 m-auto size-6 fill-white text-white" />}
      </span>
    )
  if (file.kind === "sound")
    return (
      <span aria-hidden className={cn("flex items-center justify-center gap-[3px] bg-violet-500/8", className)}>
        {Array.from({ length: 22 }, (_, i) => (
          <span
            key={i}
            className="w-[3px] rounded-full bg-violet-500/70"
            style={{ height: `${14 + 50 * Math.abs(Math.sin(i * 1.7 + file.id.length))}%` }}
          />
        ))}
      </span>
    )
  if (file.kind === "text")
    return (
      <span aria-hidden className={cn("flex items-end justify-center bg-muted/60 px-[18%]", className)}>
        <span className="h-4/5 w-full space-y-[7%] rounded-t-md bg-card p-[9%] shadow-sm ring-1 ring-border/60">
          {[70, 100, 92, 100, 58].map((width, i) => (
            <span
              key={i}
              className={cn("block h-[5%] min-h-0.5 rounded-full", i ? "bg-foreground/12" : "bg-foreground/35")}
              style={{ width: `${width}%` }}
            />
          ))}
        </span>
      </span>
    )
  if (file.kind === "sheet")
    return (
      <span aria-hidden className={cn("flex items-end justify-center bg-emerald-500/8 px-[14%]", className)}>
        <span className="grid h-4/5 w-full grid-cols-4 gap-px overflow-hidden rounded-t-md bg-border/70 ring-1 ring-border/60">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} className={i < 4 ? "bg-emerald-500/25" : "bg-card"} />
          ))}
        </span>
      </span>
    )
  return (
    <span
      aria-hidden
      className={cn(
        "flex items-center justify-center bg-brand-500/6 [&_svg]:size-10 [&_svg]:fill-brand-500/20 [&_svg]:stroke-[1.25] [&_svg]:text-brand-600 dark:[&_svg]:text-brand-400",
        className
      )}
    >
      <Folder />
    </span>
  )
}

export function FileManager() {
  const [items, setItems] = React.useState(firstItems)
  const [active, setActive] = React.useState("All files")
  const [folder, setFolder] = React.useState("")
  const [shape, setShape] = React.useState("Grid")
  const [query, setQuery] = React.useState("")
  const [sort, setSort] = React.useState<{ by: SortBy; down: boolean }>({ by: "edited", down: false })
  const [picked, setPicked] = React.useState<string[]>(["poster"])
  const [renaming, setRenaming] = React.useState<{ id: string; name: string }>()
  const [viewing, setViewing] = React.useState<string>()
  const [sheet, setSheet] = React.useState(false)
  const viewed = items.find((entry) => entry.id === viewing)
  const upload = React.useRef<HTMLInputElement>(null)

  const inBin = active === "Bin"
  const word = query.trim().toLowerCase()
  const shown = items
    .filter(
      (entry) =>
        !!entry.gone === inBin &&
        (word
          ? entry.name.toLowerCase().includes(word)
          : active === "Starred"
            ? entry.star
            : active === "Recent"
              ? entry.kind !== "folder" && entry.edited < 4
              : inBin || entry.parent === folder)
    )
    .toSorted((a, b) => {
      if ((a.kind === "folder") !== (b.kind === "folder")) return a.kind === "folder" ? -1 : 1
      const order = sort.by === "name" ? a.name.localeCompare(b.name) : a[sort.by] - b[sort.by]
      return sort.down ? -order : order
    })
  const chosen = shown.filter((entry) => picked.includes(entry.id))
  const one = chosen.length === 1 ? chosen[0] : undefined
  const trail: Item[] = []
  for (let at = items.find((entry) => entry.id === folder); at; at = items.find((entry) => entry.id === at!.parent)) trail.unshift(at)
  const used = items.reduce((sum, entry) => sum + entry.bytes, 0)
  const inside = (id: string) => items.filter((entry) => entry.parent === id && !entry.gone).length

  const go = (id: string) => {
    setFolder(id)
    setActive("All files")
    setPicked([])
    setQuery("")
  }
  const open = (entry: Item) => (entry.kind === "folder" ? go(entry.id) : setViewing(entry.id))
  const patch = (ids: string[], change: Partial<Item>) =>
    setItems((old) => old.map((entry) => (ids.includes(entry.id) ? { ...entry, ...change } : entry)))
  /** Without room for the side panel, one tap opens the folder or the file's details. */
  const pick = (id: string, more: boolean) => {
    if (!more && !matchMedia("(min-width: 64rem)").matches) {
      const entry = items.find((other) => other.id === id)!
      if (entry.kind === "folder" && !entry.gone) return go(id)
      setSheet(true)
    }
    setPicked(more ? (picked.includes(id) ? picked.filter((entry) => entry !== id) : [...picked, id]) : [id])
  }
  const bin = (ids: string[]) => {
    patch(ids, { gone: true })
    setPicked([])
    toast(ids.length === 1 ? "Moved to the bin" : `${ids.length} items moved to the bin`, {
      action: { label: "Undo", onClick: () => patch(ids, { gone: false }) },
    })
  }
  const add = (files: File[]) => {
    if (!files.length) return
    setItems([
      ...files.map((file) => ({
        id: crypto.randomUUID(),
        name: file.name,
        kind: kindOf(file),
        parent: folder,
        bytes: file.size,
        edited: 0,
        by: "Ana Beck",
      })),
      ...items,
    ])
    toast(files.length === 1 ? `${files[0].name} is in` : `${files.length} files are in`, { tone: "success" })
  }
  const makeFolder = () => {
    const id = crypto.randomUUID()
    setItems([{ id, name: "New folder", kind: "folder", parent: folder, bytes: 0, edited: 0, by: "Ana Beck" }, ...items])
    setPicked([id])
    setRenaming({ id, name: "New folder" })
  }
  const menu = (entry: Item): MenuItem[] =>
    entry.gone
      ? [{ label: "Put it back", icon: <RotateCcw />, onSelect: () => patch([entry.id], { gone: false }) }]
      : [
          { label: "Open", icon: <FolderOpen />, onSelect: () => open(entry) },
          { label: entry.star ? "Remove the star" : "Star it", icon: <Star />, onSelect: () => patch([entry.id], { star: !entry.star }) },
          { label: "Rename", icon: <Pencil />, onSelect: () => setRenaming({ id: entry.id, name: entry.name }) },
          {
            label: "Move to",
            icon: <FolderInput />,
            items: [{ id: "", name: "All files" }, ...items.filter((other) => other.kind === "folder" && !other.gone && other.id !== entry.id)].map(
              (other) => ({ label: other.name, disabled: other.id === entry.parent, onSelect: () => patch([entry.id], { parent: other.id }) })
            ),
          },
          "separator",
          { label: "Move to the bin", icon: <Trash2 />, danger: true, onSelect: () => bin([entry.id]) },
        ]
  const more = (entry: Item) => (
    <DropdownMenu
      label={`Actions for ${entry.name}`}
      placement="bottom-end"
      items={menu(entry)}
      trigger={<Ellipsis />}
      triggerProps={{ variant: "ghost", size: "icon-sm", className: "size-7", "aria-label": `Actions for ${entry.name}` }}
    />
  )
  const head = (by: SortBy, label: string, className?: string) => (
    <th className={cn("font-normal", className)} aria-sort={sort.by === by ? (sort.down ? "descending" : "ascending") : undefined}>
      <button
        type="button"
        onClick={() => setSort({ by, down: sort.by === by && !sort.down })}
        className="inline-flex items-center gap-1 rounded-sm outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        {label}
        {sort.by === by && <ArrowUp aria-hidden className={cn("size-3", sort.down && "rotate-180")} />}
      </button>
    </th>
  )
  const about = one && (
    <>
      <Peek file={one} className="aspect-4/3 w-full rounded-2xl" />
      <div className="flex items-start gap-2">
        <h2 className="min-w-0 flex-1 text-sm leading-5 font-medium break-words">{one.name}</h2>
        <IconButton
          small
          label={one.star ? "Remove the star" : "Star it"}
          pressed={!!one.star}
          onClick={() => patch([one.id], { star: !one.star })}
        >
          <Star className={cn(one.star && "fill-amber-400 text-amber-400")} />
        </IconButton>
      </div>
      <dl className="space-y-2">
        {[
          ["Kind", look[one.kind].label],
          [one.kind === "folder" ? "Holds" : "Size", one.kind === "folder" ? count(inside(one.id)) : sizeOf(one.bytes)],
          ["Changed", agoOf(one.edited)],
          ["By", one.by],
          ["In", items.find((entry) => entry.id === one.parent)?.name ?? "All files"],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="truncate">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="border-t border-border/70 pt-4">
        <h3 className="mb-2.5 font-medium">Can open it</h3>
        <ul className="space-y-2">
          {[...new Set([one.by, "Ana Beck", "Leela Varma"])].map((name, i) => (
            <li key={name} className="flex items-center gap-2">
              <SwankAvatar name={name} className="size-6" />
              <span className="flex-1">{name}</span>
              <span className="text-xs text-muted-foreground">{i ? "Can edit" : "Owner"}</span>
            </li>
          ))}
        </ul>
      </div>
      <SwankButton className="w-full" onClick={() => toast("Link copied", { tone: "success" })}>
        <Link2 />
        Copy link
      </SwankButton>
    </>
  )
  const sections: NavSection[] = [
    {
      items: [
        { label: "All files", icon: Files },
        { label: "Recent", icon: History },
        { label: "Starred", icon: Star },
        { label: "Bin", icon: Trash2 },
      ],
    },
    {
      label: "Folders",
      items: items.filter((entry) => entry.kind === "folder" && !entry.parent && !entry.gone).map((entry) => ({ label: entry.name, icon: Folder })),
    },
  ]
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Slow River Films", mark: <Clapperboard />, tint: "bg-rose-600" }}
          sections={sections}
          active={active === "All files" && trail[0] ? trail[0].name : active}
          onSelect={(label) => {
            const found = items.find((entry) => entry.name === label && entry.kind === "folder")
            if (found) return go(found.id)
            go("")
            setActive(label)
          }}
          footer={
            <div className="px-2 pb-1 text-xs">
              <div className="mb-1.5 flex justify-between">
                <span>{sizeOf(used)} used</span>
                <span className="text-muted-foreground">of 10 GB</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-foreground/8">
                <div className="h-full rounded-full bg-brand-600" style={{ width: `${Math.min(100, used / mb / 100)}%` }} />
              </div>
            </div>
          }
          user={{ name: "Ana Beck", detail: "Director" }}
        />
      }
      title={<h1 className="text-sm font-medium">{active === "All files" ? "Files" : active}</h1>}
      actions={
        <>
          <SwankButton size="sm" onClick={makeFolder} className="max-sm:hidden">
            <FolderPlus />
            New folder
          </SwankButton>
          <SwankButton size="sm" variant="primary" onClick={() => upload.current?.click()}>
            <Upload />
            Upload
          </SwankButton>
          <input
            ref={upload}
            type="file"
            multiple
            hidden
            onChange={(event) => {
              add([...(event.target.files ?? [])])
              event.target.value = ""
            }}
          />
          <ThemeToggle className="max-sm:hidden" />
        </>
      }
    >
      <div className="flex h-full min-h-0">
        <div
          className="flex min-w-0 flex-1 flex-col"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault()
            add([...event.dataTransfer.files])
          }}
        >
          <div className="flex flex-wrap items-center gap-2 px-4 pt-3 pb-2">
            {active === "All files" && !word ? (
              <nav aria-label="Folder path" className="flex min-w-0 flex-1 items-center gap-0.5 text-[13px]">
                {[{ id: "", name: "All files" }, ...trail].map((entry, i, list) => (
                  <React.Fragment key={entry.id}>
                    {i > 0 && <ChevronRight aria-hidden className="size-3.5 shrink-0 text-muted-foreground/60" />}
                    <button
                      type="button"
                      aria-current={i === list.length - 1 ? "page" : undefined}
                      onClick={() => go(entry.id)}
                      className="h-7 truncate rounded-md px-1.5 text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-[current]:font-medium aria-[current]:text-foreground"
                    >
                      {entry.name}
                    </button>
                  </React.Fragment>
                ))}
              </nav>
            ) : (
              <p className="flex-1 px-1.5 text-[13px] text-muted-foreground">{count(shown.length)}</p>
            )}
            <label className="flex h-8 w-48 items-center gap-2 rounded-lg bg-muted/60 px-2.5 focus-within:ring-2 focus-within:ring-ring max-sm:order-last max-sm:w-full">
              <Search aria-hidden className="size-3.5 text-muted-foreground" />
              <input
                aria-label="Search files"
                placeholder="Search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-[13px] outline-none"
              />
            </label>
            <SegmentedControl label="Layout" options={["Grid", "Rows"]} value={shape} onValueChange={setShape} />
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-24" onClick={(event) => event.target === event.currentTarget && setPicked([])}>
            {!shown.length && (
              <EmptyState
                icon={<FolderOpen />}
                title={word ? "No file has that name" : inBin ? "The bin is empty" : "Nothing in here yet"}
                description={word || inBin ? undefined : "Drop files anywhere on this page."}
              />
            )}
            {shape === "Grid" && shown.length > 0 && (
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-3 pt-1">
                {shown.map((entry) => (
                  <li key={entry.id} className="group relative">
                    <button
                      type="button"
                      aria-pressed={picked.includes(entry.id)}
                      onClick={(event) => pick(entry.id, event.metaKey || event.ctrlKey || event.shiftKey)}
                      onDoubleClick={() => open(entry)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" && picked.includes(entry.id)) {
                          event.preventDefault()
                          open(entry)
                        }
                        if (event.key === "Delete") bin(picked.includes(entry.id) ? picked : [entry.id])
                      }}
                      className="block w-full rounded-2xl bg-card p-1.5 text-left shadow-xs ring-1 ring-border/70 outline-none hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-brand-500/6 aria-pressed:ring-2 aria-pressed:ring-brand-500"
                    >
                      <Peek file={entry} className="aspect-4/3 w-full rounded-xl" />
                      <span className="mt-2 block truncate px-1.5 text-[13px] font-medium">{entry.name}</span>
                      <span className="block truncate px-1.5 pb-1 text-xs text-muted-foreground">
                        {entry.kind === "folder" ? count(inside(entry.id)) : `${sizeOf(entry.bytes)}, ${agoOf(entry.edited).toLowerCase()}`}
                      </span>
                    </button>
                    {entry.star && (
                      <Star
                        aria-label="Starred"
                        className="pointer-events-none absolute top-3.5 left-3.5 size-3.5 fill-amber-400 text-amber-400 drop-shadow"
                      />
                    )}
                    <span className="absolute top-2.5 right-2.5 rounded-lg bg-card/90 opacity-0 shadow-xs group-focus-within:opacity-100 group-hover:opacity-100 max-md:opacity-100">
                      {more(entry)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {shape === "Rows" && shown.length > 0 && (
              <table className="w-full table-fixed text-left text-[13px]">
                <thead className="text-xs text-muted-foreground">
                  <tr className="h-9 border-b border-border/70">
                    {head("name", "Name", "pl-2")}
                    {head("edited", "Changed", "w-28 max-sm:hidden")}
                    <th className="w-32 font-normal max-md:hidden">By</th>
                    {head("bytes", "Size", "w-20")}
                    <th className="w-10">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((entry) => (
                    <tr
                      key={entry.id}
                      onClick={(event) => pick(entry.id, event.metaKey || event.ctrlKey || event.shiftKey)}
                      onDoubleClick={() => open(entry)}
                      className={cn(
                        "h-11 border-b border-border/50 hover:bg-muted/40",
                        picked.includes(entry.id) && "bg-brand-500/8 hover:bg-brand-500/8"
                      )}
                    >
                      <td className="pr-3 pl-2">
                        <span className="flex items-center gap-2.5">
                          <span
                            aria-hidden
                            className={cn(
                              "flex size-7 shrink-0 items-center justify-center rounded-lg [&_svg]:size-3.5",
                              tones[look[entry.kind].tone].soft
                            )}
                          >
                            {look[entry.kind].icon}
                          </span>
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation()
                              open(entry)
                            }}
                            className="truncate rounded-sm font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {entry.name}
                          </button>
                          {entry.star && <Star aria-label="Starred" className="size-3.5 shrink-0 fill-amber-400 text-amber-400" />}
                        </span>
                      </td>
                      <td className="text-muted-foreground max-sm:hidden">{agoOf(entry.edited)}</td>
                      <td className="truncate text-muted-foreground max-md:hidden">{entry.by}</td>
                      <td className="text-muted-foreground tabular-nums">{entry.kind === "folder" ? "" : sizeOf(entry.bytes)}</td>
                      <td>{more(entry)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          {chosen.length > 1 && (
            <div
              role="toolbar"
              aria-label="Selected files"
              className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 rounded-2xl bg-popover p-1.5 text-[13px] whitespace-nowrap shadow-lg ring-1 ring-border"
            >
              <span className="px-2.5 font-medium tabular-nums">{chosen.length} picked</span>
              <SwankButton size="sm" variant="ghost" onClick={() => patch(picked, { star: true })}>
                <Star />
                Star
              </SwankButton>
              <SwankButton size="sm" variant="ghost" onClick={() => (inBin ? patch(picked, { gone: false }) : bin(picked))}>
                {inBin ? <RotateCcw /> : <Trash2 />}
                {inBin ? "Put back" : "Bin"}
              </SwankButton>
              <IconButton small label="Clear" onClick={() => setPicked([])}>
                <X />
              </IconButton>
            </div>
          )}
        </div>
        {one && (
          <aside
            aria-label="About this file"
            className="hidden w-72 shrink-0 space-y-4 overflow-y-auto border-l border-border/70 p-4 text-[13px] lg:block"
          >
            {about}
          </aside>
        )}
      </div>
      <SideSheet open={sheet && Boolean(one)} onOpenChange={setSheet} title="About this file">
        <div className="space-y-4">{about}</div>
      </SideSheet>
      <Dialog
        open={Boolean(viewed)}
        onOpenChange={(isOpen) => !isOpen && setViewing(undefined)}
        title={viewed?.name ?? "File"}
        description={viewed && `${sizeOf(viewed.bytes)}, changed ${agoOf(viewed.edited).toLowerCase()} by ${viewed.by}`}
        className="sm:max-w-3xl"
      >
        {viewed && <Peek file={viewed} className="aspect-video w-full rounded-xl" />}
      </Dialog>
      <Dialog
        open={!!renaming}
        onOpenChange={(isOpen) => !isOpen && setRenaming(undefined)}
        title="Rename"
        footer={
          <>
            <SwankButton onClick={() => setRenaming(undefined)}>Cancel</SwankButton>
            <SwankButton
              variant="primary"
              disabled={!renaming?.name.trim()}
              onClick={() => {
                patch([renaming!.id], { name: renaming!.name.trim() })
                setRenaming(undefined)
              }}
            >
              Rename
            </SwankButton>
          </>
        }
      >
        <TextField label="Name" value={renaming?.name ?? ""} onValueChange={(name) => setRenaming({ id: renaming!.id, name })} />
      </Dialog>
      <Toaster />
    </AppShell>
  )
}
