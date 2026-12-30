import { CursorArea } from "@/components/swank/cursor-area"

/** An area where the cursor is an arrow with a name tag, like a person in a shared document. */
export function NameCursor({ name, color = "var(--brand-500)", ...props }: Omit<React.ComponentProps<typeof CursorArea>, "cursor"> & { name: string }) {
  return (
    <CursorArea
      follow={0.5}
      onMove={(node, _x, _y, dx) => {
        const tag = node.querySelector<HTMLElement>("[data-tag]")!
        const lean = Number(tag.dataset.lean ?? 0) * 0.86 + Math.max(-22, Math.min(22, dx * 2.4)) * 0.14
        tag.dataset.lean = String(lean)
        tag.style.rotate = `${lean}deg`
        return Math.abs(lean) > 0.1
      }}
      cursor={() => (
        <>
          <svg viewBox="0 0 20 20" className="size-5 -translate-0.5 drop-shadow-[0_1px_2px_rgb(0_0_0/0.35)]" style={{ color }}><path d="M3.400 2.300c-.7-.3-1.400.4-1.100 1.100l5 13.300c.3.8 1.400.8 1.700 0l1.900-5a1 1 0 0 1 .6-.6l5-1.900c.8-.3.8-1.400 0-1.700Z" fill="currentColor" stroke="white" strokeWidth="1.500" strokeLinejoin="round" /></svg>
          <span data-tag className="absolute top-4 left-4 w-max origin-top-left rounded-full rounded-tl-[min(5px,var(--radius,5px))] px-2.5 py-1 text-xs font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_1px_2px_rgb(0_0_0/0.2),0_4px_12px_-2px_rgb(0_0_0/0.25)]" style={{ background: `color-mix(in oklab, ${color}, black 12%)` }}>{name}</span>
        </>
      )}
      {...props}
    />
  )
}
