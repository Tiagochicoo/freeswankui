"use client"

import * as React from "react"
import { Copy, Play, Plus, Trash2 } from "lucide-react"

import { type Tone } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { CanvasMinimap } from "@/components/swank/canvas-minimap"
import { CanvasObject } from "@/components/swank/canvas-object"
import { type CanvasView, InfiniteCanvas, zoomAt, ZoomControls } from "@/components/swank/infinite-canvas"
import { NodeCard, type NodeStatus } from "@/components/swank/node-card"
import { type NodeLink, NodeLinks } from "@/components/swank/node-links"
import { NodePicker } from "@/components/swank/node-picker"
import { boundsOf } from "@/components/swank/selection-box"
import { SelectionToolbar } from "@/components/swank/selection-toolbar"
import { cn } from "@/lib/utils"

export type EditorStep = { id: string; kind: string; x: number; y: number; title: string; detail?: string }
export type StepKind = {
  /** Matches the kind of a step. */ id: string
  group: string
  title: string
  detail?: string
  icon: React.ReactNode
  tone: Tone
  /** The first step of a flow has no input. */ start?: boolean
  /** Named ways out. One plain output when left out. */ outputs?: { id: string; label: string; tone?: Tone }[]
}
export type NodeEditorProps = {
  label?: string
  kinds: StepKind[]
  defaultSteps: EditorStep[]
  defaultLinks: NodeLink[]
  onFlowChange?: (steps: EditorStep[], links: NodeLink[]) => void
  className?: string
}

const wide = 208
const tall = 60
const tallFor = (kind?: StepKind) => (kind?.outputs ? tall + 24 : tall)

export function NodeEditor({ label = "Flow", kinds, defaultSteps, defaultLinks, onFlowChange, className }: NodeEditorProps) {
  const [steps, setSteps] = React.useState(defaultSteps)
  const [links, setLinks] = React.useState(defaultLinks)
  const [selected, setSelected] = React.useState<string>()
  const [run, setRun] = React.useState<Record<string, NodeStatus>>({})
  const [running, setRunning] = React.useState(false)
  const [picker, setPicker] = React.useState<{
    x: number
    y: number
    from?: { node: string; port: string; side: "in" | "out" }
    cut?: string
  } | null>(null)
  const [view, setView] = React.useState<CanvasView>({ x: 0, y: 0, zoom: 1 })
  const [screen, setScreen] = React.useState({ width: 0, height: 0 })
  const box = React.useRef<HTMLDivElement>(null)
  const kindOf = (step: EditorStep) => kinds.find((kind) => kind.id === step.kind)
  const rectOf = (step: EditorStep) => ({ x: step.x, y: step.y, width: wide, height: tallFor(kindOf(step)) })
  const nodes = steps.map((step) => ({
    ...rectOf(step),
    id: step.id,
    label: step.title,
    inputs: kindOf(step)?.start ? [] : undefined,
    outputs: kindOf(step)?.outputs,
  }))

  const fit = (width: number, height: number) => {
    const bounds = boundsOf(nodes)
    if (!bounds) return
    const zoom = Math.max(0.6, Math.min(1, (width - 56) / bounds.width, (height - 130) / bounds.height))
    setView({
      zoom, // A flow too long for the screen starts at its first step.
      x: Math.max(16, (width - bounds.width * zoom) / 2) - bounds.x * zoom,
      y: (height - bounds.height * zoom) / 2 - bounds.y * zoom,
    })
  }
  const first = React.useRef(fit)
  React.useEffect(() => {
    let ready = false
    const observer = new ResizeObserver(() => {
      if (!box.current?.offsetWidth) return
      const size = { width: box.current.offsetWidth, height: box.current.offsetHeight }
      setScreen(size)
      if (!ready) first.current(size.width, size.height)
      ready = true
    })
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])

  const save = (nextSteps: EditorStep[], nextLinks: NodeLink[]) => {
    setSteps(nextSteps)
    setLinks(nextLinks)
    onFlowChange?.(nextSteps, nextLinks)
  }
  const remove = (id: string) => {
    save(
      steps.filter((step) => step.id !== id),
      links.filter((link) => link.from !== id && link.to !== id)
    )
    setSelected(undefined)
  }
  const add = (kind: StepKind) => {
    if (!picker) return
    const id = crypto.randomUUID()
    const { from, cut } = picker
    const x = Math.round(cut || !from ? picker.x - wide / 2 : from.side === "out" ? picker.x : picker.x - wide)
    const step: EditorStep = {
      id,
      kind: kind.id,
      title: kind.title,
      detail: kind.detail,
      x,
      y: Math.round(picker.y - tallFor(kind) / 2 + (cut ? 110 : 0)),
    }
    const out = kind.outputs?.[0].id
    let next = links
    const old = links.find((link) => link.id === cut)
    if (old && !kind.start)
      next = [
        ...links.filter((link) => link !== old),
        { ...old, id: crypto.randomUUID(), to: id, toPort: undefined },
        { id: crypto.randomUUID(), from: id, fromPort: out, to: old.to, toPort: old.toPort },
      ]
    else if (from?.side === "out" && !kind.start) next = [...links, { id: crypto.randomUUID(), from: from.node, fromPort: from.port, to: id }]
    else if (from?.side === "in") next = [...links, { id: crypto.randomUUID(), from: id, fromPort: out, to: from.node, toPort: from.port }]
    save([...steps, step], next)
    setSelected(id)
    setPicker(null)
  }

  /** A pretend run. It walks the lines from the first steps and always takes the first way out. */
  React.useEffect(() => {
    if (!running) return
    const starts = steps.filter((step) => !links.some((link) => link.to === step.id)).map((step) => step.id)
    const seen = new Set<string>()
    let wave = starts
    let timer: ReturnType<typeof setTimeout>
    const next = () => {
      const now = wave.filter((id) => !seen.has(id))
      if (!now.length) {
        setRunning(false)
        return
      }
      now.forEach((id) => seen.add(id))
      setRun((old) => ({ ...old, ...Object.fromEntries(now.map((id) => [id, "running"])) }))
      timer = setTimeout(() => {
        setRun((old) => ({ ...old, ...Object.fromEntries(now.map((id) => [id, "done"])) }))
        wave = now.flatMap((id) => {
          const ways = links.filter((link) => link.from === id)
          const port = ways[0]?.fromPort
          return ways.filter((link) => link.fromPort === port).map((link) => link.to)
        })
        next()
      }, 900)
    }
    next()
    return () => clearTimeout(timer)
    // A run uses the flow as it was when it started.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running])

  const current = steps.find((step) => step.id === selected)
  const finished = !running && Object.keys(run).length > 0
  const groups = [...new Set(kinds.map((kind) => kind.group))].map((group) => ({
    label: group,
    items: kinds.filter((kind) => kind.group === group && !(picker?.cut && kind.start)),
  }))
  const middle = () => ({ x: (screen.width / 2 - view.x) / view.zoom, y: (screen.height / 2 - view.y) / view.zoom })
  const spot = picker && {
    left: Math.max(12, Math.min(screen.width - 300, picker.x * view.zoom + view.x + 8)),
    top: Math.max(12, Math.min(screen.height - 332, picker.y * view.zoom + view.y - 20)),
  }
  return (
    <div
      ref={box}
      onKeyDown={(event) => {
        if (event.key === "Escape") setPicker(null)
        if ((event.key !== "Delete" && event.key !== "Backspace") || !selected || (event.target as Element).closest("input, textarea")) return
        event.preventDefault()
        remove(selected)
      }}
      className={cn("relative h-[560px] w-full overflow-hidden rounded-2xl bg-background text-[13px] ring-1 ring-border/70", className)}
    >
      <InfiniteCanvas
        label={label}
        className="h-full"
        items={[]}
        renderItem={() => null}
        onItemChange={() => {}}
        onSelect={() => {
          setSelected(undefined)
          setPicker(null)
        }}
        view={view}
        onViewChange={setView}
      >
        <NodeLinks
          nodes={nodes}
          links={links.map((link) => ({
            ...link,
            live: running && run[link.from] === "done" && run[link.to] === "running",
            tone: run[link.from] === "done" && run[link.to] ? "green" : link.tone,
          }))}
          zoom={view.zoom}
          onConnect={(ends) => save(steps, [...links, { ...ends, id: crypto.randomUUID() }])}
          onRemove={(id) =>
            save(
              steps,
              links.filter((link) => link.id !== id)
            )
          }
          onInsert={(id, x, y) => setPicker({ x, y, cut: id })}
          onDrop={(from, x, y) => setPicker({ x, y, from })}
        >
          {steps.map((step) => {
            const kind = kindOf(step)
            return (
              <CanvasObject
                key={step.id}
                label={step.title}
                {...rectOf(step)}
                onSelect={() => setSelected(step.id)}
                onMove={(x, y) =>
                  save(
                    steps.map((one) => (one.id === step.id ? { ...one, x, y } : one)),
                    links
                  )
                }
                className="rounded-2xl"
              >
                <NodeCard
                  className="h-full justify-center"
                  icon={kind?.icon}
                  tone={kind?.tone}
                  title={step.title}
                  subtitle={step.detail}
                  status={run[step.id]}
                  selected={step.id === selected}
                  skipped={finished && !run[step.id]}
                />
              </CanvasObject>
            )
          })}
        </NodeLinks>
        {current && !picker && (
          <SelectionToolbar
            rect={rectOf(current)}
            zoom={view.zoom}
            actions={[
              [
                {
                  label: "Duplicate",
                  icon: <Copy />,
                  onSelect: () => {
                    const id = crypto.randomUUID()
                    save([...steps, { ...current, id, x: current.x + 28, y: current.y + tallFor(kindOf(current)) + 24 }], links)
                    setSelected(id)
                  },
                },
                { label: "Delete", icon: <Trash2 />, danger: true, onSelect: () => remove(current.id) },
              ],
            ]}
          />
        )}
      </InfiniteCanvas>
      <div className="absolute top-3 left-3 flex gap-2">
        <SwankButton onClick={() => setPicker(middle())}>
          <Plus />
          Add a step
        </SwankButton>
      </div>
      <SwankButton
        variant="primary"
        className="absolute top-3 right-3"
        loading={running}
        onClick={() => {
          setRun({})
          setRunning(true)
        }}
      >
        {!running && <Play />}
        {running ? "Running" : "Test run"}
      </SwankButton>
      {picker && spot && (
        <div className="absolute z-30" style={spot}>
          <NodePicker
            key={`${picker.x} ${picker.y}`}
            autoFocus
            groups={groups}
            onPick={(item) => add(kinds.find((kind) => kind.id === item.id)!)}
            onClose={() => setPicker(null)}
          />
        </div>
      )}
      <ZoomControls
        className="absolute bottom-3 left-3"
        zoom={view.zoom}
        onZoom={(zoom) => setView((old) => zoomAt(old, zoom, screen.width / 2, screen.height / 2))}
        onReset={() => fit(screen.width, screen.height)}
      />
      {screen.width > 0 && (
        <CanvasMinimap
          className="absolute right-3 bottom-3 max-sm:hidden"
          width={150}
          height={90}
          items={nodes}
          view={view}
          screen={screen}
          onViewChange={setView}
        />
      )}
      <span role="status" className="sr-only">
        {running ? "The test is running" : finished ? "The test has finished" : ""}
      </span>
    </div>
  )
}
