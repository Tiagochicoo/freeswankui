import * as React from "react"

const press = (selector: string) => (root: HTMLElement) => root.querySelector<HTMLElement>(selector)?.click()
const point = (selector: string) => (root: HTMLElement) =>
  root.querySelector(selector)?.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, pointerType: "mouse" }))

/** Pieces that show little until you use them. Their previews run this first, so the open state is what you see. */
export const stages: Record<string, (root: HTMLElement) => unknown> = {
  "address-search": (root) => {
    const input = root.querySelector("input")!
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, "lantern 8")
    input.dispatchEvent(new Event("input", { bubbles: true }))
  },
  combobox: press("input"),
  "context-menu": (root) => {
    const open = () => {
      const target = root.querySelector("[tabindex]")!
      const box = target.getBoundingClientRect()
      target.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 }))
    }
    open()
    // The menu stays where it opened, so open it again once the frame has its final size.
    const timer = setTimeout(open, 400)
    return () => clearTimeout(timer)
  },
  "date-picker": press("[popovertarget]"),
  dialog: press("button"),
  "dropdown-menu": press("[popovertarget]"),
  "filter-menu": press("[popovertarget]"),
  "guided-tour": press("button"),
  "hover-card": point("a"),
  "menu-select": (root) => root.querySelectorAll<HTMLElement>("[popovertarget], [aria-haspopup]")[1]?.click(),
  "mention-field": (root) => {
    const area = root.querySelector("textarea")!
    // Set it the way typing would, so React notices.
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(area, "The spot on the left flickers. Can we swap it, @")
    area.setSelectionRange(area.value.length, area.value.length)
    area.dispatchEvent(new Event("input", { bubbles: true }))
  },
  "phone-field": press("[popovertarget]"),
  "radial-menu": (root) => {
    const open = () => {
      const target = root.querySelector("[tabindex]")!
      const box = target.getBoundingClientRect()
      const [clientX, clientY] = [box.left + box.width / 2, box.top + box.height / 2]
      target.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX, clientY }))
      setTimeout(() => target.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: clientX + 80, clientY: clientY - 40 })), 60)
    }
    open()
    // The menu closes when the frame gets its final size, so open it once more.
    const timer = setTimeout(open, 500)
    return () => clearTimeout(timer)
  },
  popover: press("[popovertarget]"),
  select: press("[popovertarget]"),
  "side-sheet": press("button"),
  "time-picker": press("input"),
  toaster: (root) => {
    root.querySelectorAll<HTMLElement>("button").forEach((button) => button.click())
    const timer = setInterval(() => root.querySelector("button")?.click(), 3500)
    return () => clearInterval(timer)
  },
  tooltip: point("button"),
  "tree-select": press("[popovertarget]"),
}

/** Tells the frame around this page how wide it must be for a 16:10 box to hold everything. */
export type StageEvent = CustomEvent<number>

/** A demo in its open state, alone in an iframe, because open layers would otherwise cover the page around the preview. */
export function Stage({ name, children }: { name: string; children: React.ReactNode }) {
  const root = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const node = root.current!
    let clean: unknown
    let timers: number[] = []
    const fit = () => {
      const dialog = node.querySelector("dialog[open]")
      const parts = dialog ? [dialog] : [...node.querySelectorAll("[data-demo] > *, [popover], [role=listbox], [role=menu], [aria-live] > li")]
      const boxes = parts.map((part) => part.getBoundingClientRect()).filter((box) => box.width && box.height)
      if (!boxes.length) return
      const top = Math.min(...boxes.map((box) => box.top))
      const height = Math.max(...boxes.map((box) => box.bottom)) - top
      const reach = Math.max(...boxes.flatMap((box) => [innerWidth / 2 - box.left, box.right - innerWidth / 2]))
      const width = Math.ceil(Math.max(dialog ? 660 : 360, reach * 2 + 48, (height + 48) * 1.6))
      node.style.paddingTop = `${(width / 1.6 - height) / 2 + (parseFloat(getComputedStyle(node).paddingTop) - top)}px`
      frameElement?.dispatchEvent(new CustomEvent("stage", { detail: width }))
    }
    const start = () => {
      if (!node.querySelector("[data-demo] > *")) return
      watch.disconnect()
      clean = stages[name](node)
      // Hover cards and tooltips wait a moment before they open.
      timers = [250, 700].map((wait) => window.setTimeout(fit, wait))
    }
    const watch = new MutationObserver(start)
    watch.observe(node, { childList: true, subtree: true })
    start()
    return () => {
      watch.disconnect()
      timers.forEach(clearTimeout)
      if (typeof clean === "function") clean()
    }
  }, [name])
  return (
    <div ref={root} className="min-h-dvh overflow-hidden px-6 pt-6">
      <div data-demo className="mx-auto flex w-110 max-w-full justify-center">{children}</div>
    </div>
  )
}
