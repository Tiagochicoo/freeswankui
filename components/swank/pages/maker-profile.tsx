"use client"

import * as React from "react"
import { Check, CreditCard, Heart, Languages, Leaf, type LucideIcon, MapPin, Plus, ShoppingBag, Star, Truck, X } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { Dialog } from "@/components/swank/dialog"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { Slider } from "@/components/swank/slider"
import { TextArea } from "@/components/swank/text-area"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { UnderlineTabs } from "@/components/swank/underline-tabs"
import { cn } from "@/lib/utils"

type Piece = {
  id: string
  name: string
  kind: string
  price: number
  warp: string
  weft: string
  line: string
  step: number
  weave: "check" | "stripe" | "zigzag"
  left: number
  story: string
}
const pieces: Piece[] = [
  {
    id: "a",
    name: "Low tide blanket",
    kind: "Blankets",
    price: 240,
    warp: "#1e3a5f",
    weft: "#8fb3c7",
    line: "#f1e7d3",
    step: 22,
    weave: "stripe",
    left: 2,
    story: "Nine days on the big loom. The pale stripe is wool from a neighbor’s sheep.",
  },
  {
    id: "b",
    name: "Rhubarb scarf",
    kind: "Scarves",
    price: 85,
    warp: "#a3304a",
    weft: "#e58b8b",
    line: "#f6d9c4",
    step: 14,
    weave: "check",
    left: 5,
    story: "Dyed with rhubarb root and a little rust. It gets softer each winter.",
  },
  {
    id: "c",
    name: "Moss runner",
    kind: "Table",
    price: 120,
    warp: "#3f5a36",
    weft: "#9cab6c",
    line: "#e9e2bd",
    step: 18,
    weave: "zigzag",
    left: 1,
    story: "Linen and nettle. Wash it cold and hang it in the shade.",
  },
  {
    id: "d",
    name: "Brick path rug",
    kind: "Rugs",
    price: 410,
    warp: "#8c3f22",
    weft: "#d98a55",
    line: "#3a221a",
    step: 26,
    weave: "zigzag",
    left: 1,
    story: "Heavy enough to stay put. Turn it twice a year.",
  },
  {
    id: "e",
    name: "Night bus scarf",
    kind: "Scarves",
    price: 90,
    warp: "#23213f",
    weft: "#5b57a6",
    line: "#f2c14e",
    step: 12,
    weave: "stripe",
    left: 0,
    story: "Made from the ends of three other scarves. There will not be another.",
  },
  {
    id: "f",
    name: "Butter towels",
    kind: "Table",
    price: 38,
    warp: "#d8a93a",
    weft: "#f5e3a6",
    line: "#ffffff",
    step: 16,
    weave: "check",
    left: 12,
    story: "A set of two. They dry glasses without leaving lint.",
  },
]
const kinds = ["All", "Blankets", "Scarves", "Rugs", "Table"]
const reviews = [
  {
    name: "Mina Okoye",
    stars: 5,
    when: "December",
    text: "The blanket is heavier than I expected, in the best way. The dog has claimed one corner.",
    about: "Low tide blanket",
  },
  {
    name: "Julia Stone",
    stars: 5,
    when: "November",
    text: "She sent a photo when it came off the loom. I have never had that with a rug.",
    about: "Brick path rug",
  },
  {
    name: "Idris Kaplan",
    stars: 4,
    when: "September",
    text: "Lovely colors. It took two weeks longer than planned, but she told me early.",
    about: "Rhubarb scarf",
  },
]

/** Cloth drawn with gradients, so there are no pictures to load. */
function cloth({ warp, weft, line, step, weave }: Pick<Piece, "warp" | "weft" | "line" | "step" | "weave">): React.CSSProperties {
  const thread = "repeating-linear-gradient(45deg, rgb(0 0 0 / 0.07) 0 1px, transparent 1px 3px)"
  if (weave === "stripe")
    return {
      backgroundColor: weft,
      backgroundImage: `${thread}, repeating-linear-gradient(0deg, ${warp} 0 ${step * 2}px, transparent ${step * 2}px ${step * 3}px, ${line} ${step * 3}px ${step * 3.4}px, transparent ${step * 3.4}px ${step * 4}px, ${warp}99 ${step * 4}px ${step * 4.6}px, transparent ${step * 4.6}px ${step * 6}px)`,
    }
  if (weave === "zigzag")
    return {
      backgroundColor: weft,
      backgroundImage: `${thread}, linear-gradient(135deg, ${warp} 25%, transparent 25%), linear-gradient(225deg, ${warp} 25%, transparent 25%), linear-gradient(315deg, ${warp} 25%, transparent 25%), linear-gradient(45deg, ${warp} 25%, ${line} 25% 29%, transparent 29%)`,
      backgroundSize: `auto, ${step * 2}px ${step * 2}px, ${step * 2}px ${step * 2}px, ${step * 2}px ${step * 2}px, ${step * 2}px ${step * 2}px`,
      backgroundPosition: `0 0, ${step}px 0, ${step}px 0, 0 0, 0 0`,
    }
  return {
    backgroundColor: weft,
    backgroundImage: [
      thread,
      ...[90, 0].map((turn) => `repeating-linear-gradient(${turn}deg, ${line}cc 0 2px, transparent 2px ${step * 2}px)`),
      ...[90, 0].map((turn) => `repeating-linear-gradient(${turn}deg, ${warp}b0 0 ${step}px, transparent ${step}px ${step * 2}px)`),
    ].join(", "),
  }
}

export function MakerProfile() {
  const [tab, setTab] = React.useState("Work")
  const [kind, setKind] = React.useState("All")
  const [follow, setFollow] = React.useState(false)
  const [liked, setLiked] = React.useState<string[]>(["b"])
  const [open, setOpen] = React.useState<Piece>()
  const [bag, setBag] = React.useState<string[]>([])
  const [asking, setAsking] = React.useState(false)
  const [note, setNote] = React.useState("")
  const [budget, setBudget] = React.useState(200)
  const shown = pieces.filter((piece) => kind === "All" || piece.kind === kind)
  const like = (id: string) => setLiked(liked.includes(id) ? liked.filter((entry) => entry !== id) : [...liked, id])
  const add = (piece: Piece) => {
    setBag([...bag, piece.id])
    setOpen(undefined)
    toast(`${piece.name} is in your bag`, { tone: "success", action: { label: "Undo", onClick: () => setBag(bag) } })
  }
  const total = bag.reduce((sum, id) => sum + (pieces.find((piece) => piece.id === id)?.price ?? 0), 0)
  return (
    <div className="min-h-dvh bg-background text-sm text-foreground">
      <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border/70 bg-background/90 px-5 backdrop-blur sm:px-8">
        <span className="font-semibold">Handmade Street</span>
        <ThemeToggle className="ml-auto" />
        <DropdownMenu
          label="Your bag"
          placement="bottom-end"
          trigger={
            <>
              <ShoppingBag />
              {bag.length ? `$${total}` : "Bag"}
            </>
          }
          triggerProps={{ size: "sm" }}
          items={
            bag.length
              ? [
                  ...bag.map((id, i) => ({
                    label: pieces.find((piece) => piece.id === id)!.name,
                    icon: <X />,
                    onSelect: () => setBag(bag.filter((_, j) => i !== j)),
                  })),
                  "separator" as const,
                  { label: `Pay $${total}`, icon: <CreditCard />, onSelect: () => toast("Connect your checkout here") },
                ]
              : [{ label: "Nothing in it yet", disabled: true }]
          }
        />
      </header>
      <div className="h-44 sm:h-56" style={cloth({ warp: "#7a2e3a", weft: "#e0a08a", line: "#f7e6cf", step: 34, weave: "check" })} aria-hidden />
      <div className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <div className="flex flex-wrap items-end gap-x-5 gap-y-4">
          <SwankAvatar name="Romy Keller" className="-mt-12 size-26 text-3xl ring-4 ring-background" />
          <div className="min-w-0 flex-1 pt-3">
            <h1 className="text-2xl font-semibold tracking-tight">Romy Keller</h1>
            <p className="text-muted-foreground">Weaver, in an old post office near Lucerne</p>
          </div>
          <div className="flex gap-2 max-sm:w-full">
            <SwankButton onClick={() => setFollow(!follow)} aria-pressed={follow} className="max-sm:flex-1">
              {follow ? <Check /> : <Plus />}
              {follow ? "Following" : "Follow"}
            </SwankButton>
            <SwankButton variant="primary" onClick={() => setAsking(true)} className="max-sm:flex-1">
              Ask for a piece
            </SwankButton>
          </div>
        </div>
        <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          {[
            ["Sold", "184"],
            ["Followers", (1290 + (follow ? 1 : 0)).toLocaleString("en-US")],
            ["Rating", "4.8"],
            ["Usually ships in", "6 days"],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-[13px] text-muted-foreground">{label}</dt>
              <dd className="text-lg font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <UnderlineTabs
          className="mt-6"
          label="Profile"
          value={tab}
          onValueChange={setTab}
          tabs={[
            { value: "Work", label: "Work", count: pieces.length },
            { value: "Story", label: "Story" },
            { value: "Reviews", label: "Reviews", count: reviews.length },
          ]}
        />
        {tab === "Work" && (
          <>
            <div role="group" aria-label="Kind" className="flex gap-1.5 overflow-x-auto py-5">
              {kinds.map((entry) => (
                <button
                  key={entry}
                  type="button"
                  aria-pressed={kind === entry}
                  onClick={() => setKind(entry)}
                  className="h-8 shrink-0 rounded-full px-3.5 text-[13px] font-medium ring-1 ring-border outline-none ring-inset hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground aria-pressed:text-background aria-pressed:ring-0"
                >
                  {entry}
                </button>
              ))}
            </div>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-3">
              {shown.map((piece) => (
                <li key={piece.id} className="group relative">
                  <button
                    type="button"
                    onClick={() => setOpen(piece)}
                    className="block w-full rounded-3xl text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                  >
                    <span aria-hidden className="block aspect-4/5 overflow-hidden rounded-2xl sm:rounded-3xl">
                      <span
                        className={cn(
                          "block size-full transition-[scale] duration-500 group-hover:scale-104 motion-reduce:transition-none",
                          !piece.left && "opacity-60"
                        )}
                        style={cloth(piece)}
                      />
                    </span>
                    <span className="mt-3 flex items-baseline justify-between gap-2 max-sm:text-[13px]">
                      <span className="truncate font-medium">{piece.name}</span>
                      <span className="tabular-nums">${piece.price}</span>
                    </span>
                    <span className="text-[13px] text-muted-foreground">
                      {piece.left === 0 ? "Sold" : piece.left === 1 ? "Only one" : `${piece.left} left`}
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={liked.includes(piece.id)}
                    aria-label={`Save ${piece.name}`}
                    onClick={() => like(piece.id)}
                    className="absolute top-2 right-2 sm:top-3 sm:right-3 flex size-9 items-center justify-center rounded-full bg-background/90 shadow-sm transition-[scale] outline-none hover:scale-108 focus-visible:ring-2 focus-visible:ring-ring active:scale-95 motion-reduce:transition-none"
                  >
                    <Heart className={cn("size-4", liked.includes(piece.id) && "fill-red-500 text-red-500")} />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {tab === "Story" && (
          <div className="grid gap-10 py-8 md:grid-cols-[1fr_16rem]">
            <div className="max-w-prose space-y-4 text-[15px] leading-7">
              <p>I learned on my aunt’s loom, which took up the whole bedroom. We slept in the kitchen that winter and nobody minded.</p>
              <p>
                Now the loom stands where people used to queue for stamps. I dye with what grows nearby: rhubarb, walnut, nettle, and onion skins from
                the café next door.
              </p>
              <p>I make about four pieces a month. If you want something in a certain size, ask early. Autumn fills up first.</p>
            </div>
            <ul className="h-fit space-y-3 rounded-2xl bg-muted/50 p-5 text-[13px]">
              {[
                [MapPin, "Lucerne, Switzerland"],
                [Leaf, "Plant dyes only"],
                [Truck, "Ships to 31 countries"],
                [Languages, "German, French, English"],
              ].map(([icon, text]) => {
                const Mark = icon as LucideIcon
                return (
                  <li key={text as string} className="flex items-center gap-2.5">
                    <Mark aria-hidden className="size-4 text-muted-foreground" />
                    {text as string}
                  </li>
                )
              })}
            </ul>
          </div>
        )}
        {tab === "Reviews" && (
          <ul className="max-w-2xl divide-y divide-border/60">
            {reviews.map((review) => (
              <li key={review.name} className="flex gap-3.5 py-6">
                <SwankAvatar name={review.name} className="size-9" />
                <div>
                  <p className="flex flex-wrap items-center gap-x-2">
                    <span className="font-medium">{review.name}</span>
                    <span className="text-[13px] text-muted-foreground">
                      {review.when}, {review.about}
                    </span>
                  </p>
                  <p aria-label={`${review.stars} of 5 stars`} role="img" className="my-1.5 flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className={cn("size-3.5", star <= review.stars ? "fill-amber-400 text-amber-400" : "text-foreground/20")} />
                    ))}
                  </p>
                  <p className="leading-6">{review.text}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Dialog
        open={!!open}
        onOpenChange={(next) => !next && setOpen(undefined)}
        title={open?.name ?? ""}
        description={open && `$${open.price}, ${open.kind.toLowerCase()}`}
        footer={
          open && (
            <>
              <SwankButton
                onClick={() => {
                  setOpen(undefined)
                  setNote(`Something like the ${open.name.toLowerCase()}, but `)
                  setAsking(true)
                }}
              >
                Ask for one like it
              </SwankButton>
              <SwankButton variant="primary" disabled={bag.filter((id) => id === open.id).length >= open.left} onClick={() => add(open)}>
                {open.left ? "Put in bag" : "Sold"}
              </SwankButton>
            </>
          )
        }
      >
        {open && (
          <>
            <div aria-hidden className="mb-4 aspect-16/10 rounded-2xl" style={cloth(open)} />
            <p className="leading-6">{open.story}</p>
          </>
        )}
      </Dialog>
      <Dialog
        open={asking}
        onOpenChange={setAsking}
        title="Ask for a piece"
        description="Romy answers within two days. You only pay once you agree."
        footer={
          <>
            <SwankButton onClick={() => setAsking(false)}>Cancel</SwankButton>
            <SwankButton
              variant="primary"
              disabled={!note.trim()}
              onClick={() => {
                setAsking(false)
                setNote("")
                toast("Romy has your note", { tone: "success" })
              }}
            >
              Send
            </SwankButton>
          </>
        }
      >
        <div className="space-y-4">
          <TextArea label="What would you like?" rows={4} placeholder="Size, colors, and when you need it" value={note} onValueChange={setNote} />
          <Slider label="Budget" min={40} max={800} step={20} value={budget} onValueChange={setBudget} format={(value) => `$${value}`} />
        </div>
      </Dialog>
      <Toaster />
    </div>
  )
}
