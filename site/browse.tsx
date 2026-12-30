import { SwankButton } from "@/components/swank/button"
import { MenuSelect } from "@/components/swank/menu-select"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { items, type Item } from "./catalog"
import { setParams } from "./router"
import { kinds, PageTitle, search } from "./shell"
import { ItemCard } from "./ui"

const categoriesOf = (list: Item[]) => [...new Set(list.map((item) => item.category))].sort()
const everything = "All categories"

/** Every item with a live preview. The filters live in the address, so a filtered view can be shared. */
export function Browse({ params }: { params: URLSearchParams }) {
  const kind = kinds.find((k) => k.kind === params.get("kind"))?.kind
  const category = params.get("category") ?? undefined
  const query = params.get("q") ?? ""
  const pool = items.filter((item) => !kind || item.kind === kind)
  const results = search(pool.filter((item) => !category || item.category === category), query)

  return (
    <div className="pt-8 pb-24 lg:pt-10">
      <PageTitle title="Components">Everything you can add to your project, with live previews in light and dark.</PageTitle>
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <input
          type="search"
          value={query}
          aria-label="Filter the list"
          placeholder={`Filter ${items.length} items`}
          onChange={(event) => setParams({ q: event.target.value })}
          className="h-8 w-full rounded-lg bg-background px-3 text-[13px] shadow-xs ring-1 ring-border outline-none ring-inset placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring sm:w-56 dark:bg-input/30"
        />
        <SegmentedControl
          label="Type"
          value={kind ?? "all"}
          onValueChange={(value) => setParams({ kind: value === "all" ? undefined : value, category: undefined })}
          options={[{ value: "all", label: "All" }, ...kinds.map((k) => ({ value: k.kind, label: k.label }))]}
        />
        <MenuSelect
          label="Category"
          options={[everything, ...categoriesOf(pool)]}
          value={category && categoriesOf(pool).includes(category) ? category : everything}
          onValueChange={(value) => setParams({ category: value === everything ? undefined : value })}
        />
      </div>
      <p role="status" className="sr-only">{results.length} results</p>
      <div className="space-y-12">
        {kinds.map((group) => {
          const list = results.filter((item) => item.kind === group.kind)
          return list.length ? (
            <section key={group.kind} aria-labelledby={`group-${group.kind}`}>
              <h2 id={`group-${group.kind}`} className="mb-4 text-lg font-semibold tracking-[-0.02em]">
                {group.label} <span className="ml-1 text-sm font-normal text-muted-foreground tabular-nums">{list.length}</span>
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((item) => <ItemCard key={item.name} item={item} />)}
              </div>
            </section>
          ) : null
        })}
      </div>
      {results.length === 0 && (
        <div className="flex flex-col items-center py-24 text-center">
          <p className="font-medium">No matches</p>
          <p className="mt-1 text-sm text-muted-foreground">Try another word, or look through everything.</p>
          <SwankButton className="mt-4" onClick={() => setParams({ q: undefined, kind: undefined, category: undefined })}>Show everything</SwankButton>
        </div>
      )}
    </div>
  )
}
