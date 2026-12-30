import { CursorArea } from "@/components/swank/cursor-area"

/** An area where the cursor is an arrow with a name tag, like a person in a shared document. */
export function NameCursor({ name, color = "#6366f1", ...props }: Omit<React.ComponentProps<typeof CursorArea>, "cursor"> & { name: string }) {
  return (
    <CursorArea
      follow={0.5}
      onMove={(node, _x, _y, dx) => {
        const tag = node.querySelector<HTMLElement>("[data-tag]")!
        const lean = Number(tag.dataset.lean ?? 0) * 0.88 + Math.max(-16, Math.min(16, dx * 1.6)) * 0.12
        tag.dataset.lean = String(lean)
        tag.style.rotate = `${lean}deg`
      }}
      cursor={() => (
        <>
          <svg viewBox="0 0 16 16" className="size-5 -translate-x-0.5 -translate-y-0.5 drop-shadow-sm" style={{ color }}><path d="M2 1.500 13.500 7 8.400 8.700 6 14Z" fill="currentColor" stroke="white" strokeWidth="1" strokeLinejoin="round" /></svg>
          <span data-tag className="absolute top-4 left-4 w-max origin-top-left rounded-full px-2.5 py-1 text-xs font-medium text-white shadow-sm" style={{ background: `color-mix(in oklab, ${color}, black 12%)` }}>{name}</span>
        </>
      )}
      {...props}
    />
  )
}
