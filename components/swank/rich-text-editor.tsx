"use client"

import * as React from "react"
import {
  Bold,
  Heading2,
  Heading3,
  Italic,
  Link2,
  List,
  ListOrdered,
  Pilcrow,
  Quote,
  Redo2,
  SquareCode,
  Strikethrough,
  Underline,
  Undo2,
  Unlink,
} from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { floating, lifted } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

type Block = "p" | "h2" | "h3" | "ul" | "ol" | "blockquote" | "pre"

const blocks: { block: Block; label: string; hint: string; words: string; icon: React.ReactNode }[] = [
  { block: "p", label: "Text", hint: "Plain paragraph", words: "text plain paragraph", icon: <Pilcrow /> },
  { block: "h2", label: "Heading", hint: "Starts a section", words: "heading title big", icon: <Heading2 /> },
  { block: "h3", label: "Small heading", hint: "Starts a part of a section", words: "small heading subtitle", icon: <Heading3 /> },
  { block: "ul", label: "Bullets", hint: "List in any order", words: "bullets list unordered", icon: <List /> },
  { block: "ol", label: "Numbers", hint: "List in a fixed order", words: "numbers list ordered steps", icon: <ListOrdered /> },
  { block: "blockquote", label: "Quote", hint: "Someone else's words", words: "quote citation", icon: <Quote /> },
  { block: "pre", label: "Code", hint: "Keeps its spacing", words: "code snippet", icon: <SquareCode /> },
]
const typed: Record<string, Block> = { "#": "h2", "##": "h3", "-": "ul", "*": "ul", "1.": "ol", ">": "blockquote", "```": "pre" }
const marks = [
  { command: "bold", label: "Bold", keys: "B", icon: <Bold /> },
  { command: "italic", label: "Italic", keys: "I", icon: <Italic /> },
  { command: "underline", label: "Underline", keys: "U", icon: <Underline /> },
  { command: "strikeThrough", label: "Strikethrough", keys: "Shift X", icon: <Strikethrough /> },
]

const keep = new Set("P H2 H3 UL OL LI BLOCKQUOTE PRE BR STRONG EM U S A".split(" "))
const rename: Record<string, string> = { B: "STRONG", I: "EM", STRIKE: "S", DEL: "S", H1: "H2", H4: "H3", H5: "H3", H6: "H3", DIV: "P" }
const drop = new Set("SCRIPT STYLE TEMPLATE NOSCRIPT IFRAME OBJECT EMBED SVG MATH HEAD TITLE META LINK".split(" "))
const inside = "P,H2,H3,UL,OL,BLOCKQUOTE,PRE,DIV,TABLE"

/** Reduces HTML to the tags this editor makes. Everything else is unwrapped or removed, and so are all attributes except safe links. */
export function cleanHtml(html: string) {
  const from = new DOMParser().parseFromString(html, "text/html")
  const to = document.implementation.createHTMLDocument("")
  const copy = (node: Node, parent: Node) => {
    if (node.nodeType === Node.TEXT_NODE) return void parent.appendChild(to.createTextNode(node.textContent ?? ""))
    if (!(node instanceof Element)) return
    const tag = rename[node.tagName.toUpperCase()] ?? node.tagName.toUpperCase()
    if (drop.has(tag)) return
    let target = parent
    // A div that only groups other blocks is not a paragraph.
    if (keep.has(tag) && !(tag === "P" && node.querySelector(inside))) {
      const made = to.createElement(tag)
      if (tag === "A") {
        const href = node.getAttribute("href")?.trim() ?? ""
        if (/^(https?:|mailto:|tel:)/i.test(href)) {
          made.setAttribute("href", href)
          made.setAttribute("rel", "noopener noreferrer")
          target = parent.appendChild(made)
        }
      } else target = parent.appendChild(made)
    }
    node.childNodes.forEach((child) => copy(child, target))
  }
  from.body.childNodes.forEach((node) => copy(node, to.body))
  // Next to blocks, loose text needs a paragraph of its own.
  if ([...to.body.children].some((child) => child.matches(inside))) {
    let open: Element | null = null
    for (const node of [...to.body.childNodes]) {
      if (node instanceof Element && node.matches(inside)) open = null
      else if (open || node.textContent?.trim()) {
        if (!open) {
          open = to.createElement("p")
          node.before(open)
        }
        open.append(node)
      } else node.remove()
    }
  }
  return to.body.innerHTML
}

export type RichTextEditorProps = {
  label: string
  /** HTML to start with. It is cleaned before it is shown. */
  defaultValue?: string
  /** Called with clean HTML after every change. Clean it again on your server before you show it to others. */
  onValueChange?: (html: string) => void
  placeholder?: string
  /** What to show at the end of the bar under the text. */
  footer?: React.ReactNode
  className?: string
}

export function RichTextEditor({
  label,
  defaultValue = "",
  onValueChange,
  placeholder = "Write, or press / for blocks",
  footer,
  className,
}: RichTextEditorProps) {
  const id = React.useId()
  const box = React.useRef<HTMLDivElement>(null)
  const area = React.useRef<HTMLDivElement>(null)
  const linkPanel = React.useRef<HTMLFormElement>(null)
  const saved = React.useRef<Range | null>(null)
  const [on, setOn] = React.useState<Record<string, boolean>>({})
  const [block, setBlock] = React.useState<Block>("p")
  const [count, setCount] = React.useState(0)
  const [empty, setEmpty] = React.useState(!defaultValue)
  const [url, setUrl] = React.useState("")
  const [linked, setLinked] = React.useState(false)
  const [linkAt, setLinkAt] = React.useState({ left: 0, top: 0 })
  const [menu, setMenu] = React.useState<{ x: number; y: number; query: string } | null>(null)
  const [cursor, setCursor] = React.useState(0)
  const found = menu ? blocks.filter((one) => one.words.split(" ").some((word) => word.startsWith(menu.query.toLowerCase()))) : []

  /** The line the caret is in. */
  const line = () => {
    const at = getSelection()?.anchorNode
    const node = at instanceof Element ? at : at?.parentElement
    const found = node?.closest<HTMLElement>("p,h2,h3,li,blockquote,pre")
    return found && area.current?.contains(found) ? found : null
  }
  const report = () => {
    const node = area.current!
    // The browser leaves nothing behind when all text is deleted, and then has no block to type in.
    if (!node.firstElementChild) {
      node.innerHTML = "<p><br></p>"
      if (document.activeElement === node) getSelection()?.collapse(node.firstChild, 0)
    }
    // Chrome puts new lists inside the paragraph they came from. Lift them out and keep the caret.
    const nested = [...node.querySelectorAll(":scope > p")].filter((p) => p.querySelector("ul,ol,blockquote,pre,h2,h3,p"))
    if (nested.length) {
      const now = getSelection()
      const [caret, offset] = [now?.anchorNode, now?.anchorOffset ?? 0]
      nested.forEach((p) => p.replaceWith(...[...p.childNodes].filter((child) => child.textContent || child instanceof HTMLElement)))
      if (caret?.isConnected) now?.collapse(caret, offset)
    }
    const text = node.innerText.trim()
    setCount(text ? text.split(/\s+/).length : 0)
    setEmpty(!text && !node.querySelector("li,h2,h3,blockquote,pre"))
    onValueChange?.(text ? cleanHtml(node.innerHTML) : "")
  }

  const first = React.useRef({ defaultValue, report })
  React.useEffect(() => {
    document.execCommand("defaultParagraphSeparator", false, "p")
    area.current!.innerHTML = cleanHtml(first.current.defaultValue) || "<p><br></p>"
    const text = area.current!.innerText.trim()
    setCount(text ? text.split(/\s+/).length : 0)
    const look = () => {
      const now = getSelection()
      if (!now?.anchorNode || !area.current?.contains(now.anchorNode)) return
      setOn(
        Object.fromEntries([
          ...marks.map((mark) => [mark.command, document.queryCommandState(mark.command)]),
          ["link", Boolean(now.anchorNode.parentElement?.closest("a"))],
        ])
      )
      const node = line()
      setBlock(((node?.tagName === "LI" ? node.parentElement! : node)?.tagName.toLowerCase() as Block) ?? "p")
    }
    document.addEventListener("selectionchange", look)
    return () => document.removeEventListener("selectionchange", look)
  }, [])

  const run = (command: string, value?: string) => {
    area.current?.focus()
    document.execCommand(command, false, value)
    report()
  }
  const turnInto = (to: Block) => {
    const now = line()
    const list = now?.tagName === "LI" ? now.parentElement!.tagName.toLowerCase() : undefined
    if (to === "ul" || to === "ol") {
      // Lists inside a heading or a quote come out nested, so go through a paragraph.
      if (!list) run("formatBlock", "p")
      return run(to === "ul" ? "insertUnorderedList" : "insertOrderedList")
    }
    if (list) run(list === "ul" ? "insertUnorderedList" : "insertOrderedList")
    if (now?.tagName === "BLOCKQUOTE") run("outdent")
    run("formatBlock", now?.tagName.toLowerCase() === to ? "p" : to)
  }
  /** Text of the line up to the caret. */
  const before = () => {
    const now = getSelection()
    const node = line()
    if (!now?.isCollapsed || !node || !now.anchorNode) return ""
    const range = document.createRange()
    range.setStart(node, 0)
    range.setEnd(now.anchorNode, now.anchorOffset)
    return range.toString()
  }
  const eraseBack = (length: number) => {
    const now = getSelection()
    for (let i = 0; i < length; i++) now?.modify("extend", "backward", "character")
    document.execCommand("delete")
  }
  const choose = (to?: Block) => {
    if (!to || !menu) return
    area.current?.focus()
    eraseBack(menu.query.length + 1)
    setMenu(null)
    turnInto(to)
  }
  const openLink = () => {
    const now = getSelection()
    const at = now?.rangeCount ? now.getRangeAt(0).cloneRange() : null
    if (!at || !area.current?.contains(at.startContainer)) return
    const link = at.startContainer.parentElement?.closest("a")
    if (link && at.collapsed) at.selectNodeContents(link)
    saved.current = at
    setLinked(Boolean(link))
    setUrl(link?.getAttribute("href") ?? "")
    const near = at.getClientRects()[0] ?? (at.startContainer instanceof Element ? at.startContainer : at.startContainer.parentElement!).getBoundingClientRect()
    setLinkAt({ left: Math.max(8, Math.min(near.left, innerWidth - 340)), top: near.bottom + 58 > innerHeight ? near.top - 54 : near.bottom + 8 })
    linkPanel.current?.showPopover()
  }
  const setLink = (href: string) => {
    linkPanel.current?.hidePopover()
    const range = saved.current
    if (!range) return
    area.current?.focus()
    const now = getSelection()
    now?.removeAllRanges()
    now?.addRange(range)
    if (!href) return run("unlink")
    const full = /^(https?:|mailto:|tel:)/i.test(href) ? href : href.includes("@") ? `mailto:${href}` : `https://${href}`
    if (!range.collapsed) return run("createLink", full)
    const link = document.createElement("a")
    link.href = full
    link.textContent = href
    run("insertHTML", link.outerHTML)
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    const mod = event.metaKey || event.ctrlKey
    if (menu && found.length) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault()
        return setCursor((cursor + (event.key === "ArrowDown" ? 1 : -1) + found.length) % found.length)
      }
      if (event.key === "Enter" || event.key === "Tab") {
        event.preventDefault()
        return choose(found[cursor]?.block)
      }
    }
    if (menu && event.key === "Escape") {
      event.preventDefault()
      event.stopPropagation()
      return setMenu(null)
    }
    if (mod && event.key.toLowerCase() === "k") {
      event.preventDefault()
      return openLink()
    }
    if (mod && event.shiftKey && event.key.toLowerCase() === "x") {
      event.preventDefault()
      return run("strikeThrough")
    }
    const node = line()
    if (event.key === " " && node && ["P", "DIV"].includes(node.tagName) && typed[before()]) {
      event.preventDefault()
      const to = typed[before()]
      eraseBack(before().length)
      return turnInto(to)
    }
    if (event.key === "Enter" && !event.shiftKey && node && ["PRE", "BLOCKQUOTE", "H2", "H3"].includes(node.tagName)) {
      // Enter in an empty quote or heading goes back to plain text, and so does Cmd or Ctrl Enter in code.
      if (!node.innerText.trim() || (mod && node.tagName === "PRE")) {
        event.preventDefault()
        if (!node.innerText.trim()) return turnInto("p")
        const next = document.createElement("p")
        next.innerHTML = "<br>"
        node.after(next)
        getSelection()?.collapse(next, 0)
        return report()
      }
      if (node.tagName === "PRE") {
        event.preventDefault()
        run("insertLineBreak")
      }
    }
    if (event.key === "Backspace" && node && !before() && getSelection()?.isCollapsed && ["H2", "H3", "BLOCKQUOTE", "PRE"].includes(node.tagName)) {
      event.preventDefault()
      turnInto("p")
    }
  }

  const onInput = (event: React.InputEvent<HTMLDivElement>) => {
    const node = area.current!
    // Deleting everything should not leave you writing in the old heading.
    if (event.nativeEvent.inputType?.startsWith("delete") && !node.textContent && node.children.length === 1 && node.firstElementChild!.tagName !== "P") {
      node.innerHTML = ""
    }
    report()
    const query = before().match(/(?:^|\s)\/([a-z]*)$/i)?.[1]
    const range = getSelection()?.rangeCount ? getSelection()!.getRangeAt(0) : null
    if (query === undefined || !range) return setMenu(null)
    const at = range.getBoundingClientRect()
    const frame = box.current!.getBoundingClientRect()
    setCursor(0)
    setMenu({ x: Math.max(8, Math.min(at.left - frame.left, frame.width - 248)), y: at.bottom - frame.top + 6, query })
  }

  const tool = "aria-pressed:bg-foreground/9 aria-pressed:text-foreground dark:aria-pressed:bg-white/14"
  const still = (event: React.PointerEvent) => event.preventDefault()
  return (
    <div
      ref={box}
      className={cn(
        "relative w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70 outline-3 outline-transparent transition-[box-shadow,outline-color] has-[[contenteditable]:focus]:ring-foreground/30 has-[[contenteditable]:focus]:outline-ring/20",
        className
      )}
    >
      <div
        role="toolbar"
        aria-label="Formatting"
        aria-controls={`${id}-text`}
        onKeyDown={(event) => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
          const all = [...event.currentTarget.querySelectorAll<HTMLElement>(":scope > button")]
          const at = all.indexOf(event.target as HTMLElement)
          if (at < 0) return
          event.preventDefault()
          all[(at + (event.key === "ArrowRight" ? 1 : -1) + all.length) % all.length].focus()
        }}
        className="flex items-center gap-0.5 overflow-x-auto border-b border-foreground/8 p-1.5 [scrollbar-width:none]"
      >
        {blocks.slice(1).map((one, i) => (
          <SwankButton
            key={one.block}
            variant="ghost"
            size="icon"
            title={one.label}
            aria-label={one.label}
            aria-pressed={block === one.block}
            tabIndex={i === 0 ? 0 : -1}
            onPointerDown={still}
            onClick={() => turnInto(one.block)}
            className={tool}
          >
            {one.icon}
          </SwankButton>
        ))}
        <span aria-hidden className="mx-1 h-4 w-px shrink-0 bg-border" />
        {marks.map((mark) => (
          <SwankButton
            key={mark.command}
            variant="ghost"
            size="icon"
            title={mark.label}
            aria-label={mark.label}
            aria-pressed={on[mark.command] ?? false}
            tabIndex={-1}
            onPointerDown={still}
            onClick={() => run(mark.command)}
            className={tool}
          >
            {mark.icon}
          </SwankButton>
        ))}
        <SwankButton
          variant="ghost"
          size="icon"
          title="Link"
          aria-label="Link"
          aria-pressed={on.link ?? false}
          tabIndex={-1}
          onPointerDown={still}
          onClick={openLink}
          className={tool}
        >
          <Link2 />
        </SwankButton>
        <span aria-hidden className="mx-1 h-4 w-px shrink-0 bg-border" />
        <SwankButton variant="ghost" size="icon" title="Undo" aria-label="Undo" tabIndex={-1} onPointerDown={still} onClick={() => run("undo")}>
          <Undo2 />
        </SwankButton>
        <SwankButton variant="ghost" size="icon" title="Redo" aria-label="Redo" tabIndex={-1} onPointerDown={still} onClick={() => run("redo")}>
          <Redo2 />
        </SwankButton>
      </div>
      <form
        ref={linkPanel}
        popover="auto"
        aria-label="Link"
        onSubmit={(event) => {
          event.preventDefault()
          setLink(url.trim())
        }}
        onToggle={(event) => event.newState === "open" && event.currentTarget.querySelector("input")?.focus()}
        style={linkAt}
        className={cn(floating(), "m-0 p-1.5 [position-area:none]")}
      >
        <span className="flex items-center gap-1">
          <input
            aria-label="Link address"
            placeholder="site.com or name@site.com"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            className="h-8 w-56 min-w-0 flex-1 bg-transparent px-2 text-[13px] outline-none placeholder:text-muted-foreground pointer-coarse:text-base"
          />
          <SwankButton type="submit" variant="primary" size="sm" disabled={!url.trim()}>
            Link
          </SwankButton>
          {linked && (
            <SwankButton variant="ghost" size="icon-sm" aria-label="Remove link" onClick={() => setLink("")}>
              <Unlink />
            </SwankButton>
          )}
        </span>
      </form>
      <div className="relative">
        {empty && (
          <p aria-hidden className="pointer-events-none absolute top-5 left-6 text-[15px] leading-7 text-muted-foreground">
            {placeholder}
          </p>
        )}
        <div
          ref={area}
          id={`${id}-text`}
          role="textbox"
          aria-multiline
          aria-label={label}
          contentEditable
          suppressContentEditableWarning
          onInput={onInput}
          onKeyDown={onKeyDown}
          onBlur={() => setMenu(null)}
          onPaste={(event) => {
            const html = event.clipboardData.getData("text/html")
            if (!html) return
            event.preventDefault()
            run("insertHTML", cleanHtml(html))
          }}
          onClick={(event) => {
            const link = (event.target as Element).closest("a")
            if (link && (event.metaKey || event.ctrlKey)) window.open(link.href, "_blank", "noopener")
          }}
          className={cn(
            "max-h-96 min-h-44 overflow-y-auto px-6 py-5 text-[15px] leading-7 outline-none",
            "[&>*+*]:mt-3 [&_a]:text-brand-700 [&_a]:underline [&_a]:decoration-brand-700/35 [&_a]:underline-offset-3 dark:[&_a]:text-brand-400 dark:[&_a]:decoration-brand-400/40",
            "[&_h2]:text-xl [&_h2]:leading-7 [&_h2]:font-semibold [&_h2]:tracking-[-0.015em] [&>*+h2]:mt-6 [&_h3]:text-base [&_h3]:font-semibold [&>*+h3]:mt-5",
            "[&_li]:pl-1 [&_li+li]:mt-1 [&_li::marker]:text-muted-foreground [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5",
            "[&_blockquote]:border-l-2 [&_blockquote]:border-foreground/25 [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground [&_blockquote+blockquote]:mt-0",
            "[&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-muted [&_pre]:px-4 [&_pre]:py-3 [&_pre]:font-mono [&_pre]:text-[13px] [&_pre]:leading-6"
          )}
        />
      </div>
      {menu && found.length > 0 && (
        <ul
          role="listbox"
          aria-label="Blocks"
          onPointerDown={(event) => event.preventDefault()}
          className={cn(
            "absolute z-20 w-60 rounded-xl bg-popover p-1 text-popover-foreground transition-opacity duration-150 starting:opacity-0",
            lifted
          )}
          style={{ left: menu.x, top: menu.y }}
        >
          {found.map((one, i) => (
            <li
              key={one.block}
              role="option"
              aria-selected={i === cursor}
              onPointerMove={() => setCursor(i)}
              onClick={() => choose(one.block)}
              className={cn("flex cursor-pointer items-center gap-2.5 rounded-lg px-1.5 py-1", i === cursor && "bg-accent text-accent-foreground")}
            >
              <span
                aria-hidden
                className="flex size-7 items-center justify-center rounded-md bg-background text-muted-foreground ring-1 ring-border/70 dark:bg-muted [&_svg]:size-3.5"
              >
                {one.icon}
              </span>
              <span className="leading-4">
                <span className="block font-medium">{one.label}</span>
                <span className="text-[11px] text-muted-foreground">{one.hint}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className="flex min-h-10 items-center gap-3 border-t border-foreground/8 px-3 py-1.5 text-xs text-muted-foreground">
        <span className="pl-3 tabular-nums">{count === 1 ? "1 word" : `${count.toLocaleString("en-US")} words`}</span>
        <span className="ml-auto">{footer}</span>
      </div>
    </div>
  )
}
