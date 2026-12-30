"use client"

import * as React from "react"
import { Check, Minus, Plus, Star } from "lucide-react"

import { Disclosure } from "@/components/swank/collapse"
import { IconButton } from "@/components/swank/icon-button"
import { ProductArt, type ProductKind } from "@/components/swank/product-art"
import { money } from "@/components/swank/shop-card"
import { cn } from "@/lib/utils"

export type ShowcaseProduct = {
  name: string
  price: number
  kind: ProductKind
  text: string
  rating: number
  reviews: number
  colors: { name: string; value: string }[]
  sizes?: { label: string; left?: number }[]
  details: { title: string; text: string }[]
  promises: { icon: React.ReactNode; text: string }[]
}

export function ProductShowcase({
  product,
  onAdd,
  className,
}: {
  product: ShowcaseProduct
  onAdd?: (choice: { color: string; size?: string; count: number }) => void
  className?: string
}) {
  const id = React.useId()
  const [view, setView] = React.useState(0)
  const [color, setColor] = React.useState(0)
  const [size, setSize] = React.useState(product.sizes?.find((option) => option.left !== 0)?.label)
  const [count, setCount] = React.useState(1)
  const [added, setAdded] = React.useState(false)
  const shade = product.colors[color]
  const left = product.sizes?.find((option) => option.label === size)?.left
  const views = [
    { label: "Front", style: "scale-90" },
    { label: "Close", style: "scale-[1.7] translate-y-[8%]" },
    { label: "In a pair", style: "scale-75", pair: true },
    { label: "In the dark", style: "scale-90", dark: true },
  ]
  const picture = (i: number, big: boolean) => (
    <span className={cn("absolute inset-0 flex items-center justify-center", views[i].dark ? "bg-neutral-900" : "bg-muted/70")}>
      <span className={cn("size-full transition-[scale,translate] duration-500", views[i].style, views[i].pair && "-translate-x-[14%]")}>
        <ProductArt
          kind={product.kind}
          color={shade.value}
          label={big ? `${product.name} in ${shade.name}, ${views[i].label.toLowerCase()}` : undefined}
        />
      </span>
      {views[i].pair && (
        <span className="absolute inset-0 translate-x-[18%] translate-y-[5%] scale-75">
          <ProductArt kind={product.kind} color={product.colors[(color + 1) % product.colors.length].value} />
        </span>
      )}
    </span>
  )
  React.useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(false), 2000)
    return () => clearTimeout(timer)
  }, [added])
  return (
    <section className={cn("mx-auto grid w-full max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1.1fr_1fr] md:gap-12", className)}>
      <div className="self-start md:sticky md:top-6">
        <div key={view} className="relative aspect-square overflow-hidden rounded-4xl transition-opacity duration-400 starting:opacity-60">
          {picture(view, true)}
        </div>
        <div role="group" aria-label="Views" className="mt-3 grid grid-cols-4 gap-3">
          {views.map((item, i) => (
            <button
              key={item.label}
              type="button"
              aria-label={item.label}
              aria-pressed={view === i}
              onClick={() => setView(i)}
              className="relative aspect-square overflow-hidden rounded-2xl ring-offset-2 ring-offset-background transition-shadow outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-foreground"
            >
              {picture(i, false)}
            </button>
          ))}
        </div>
      </div>
      <div className="text-sm">
        <h1 className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">{product.name}</h1>
        <div className="mt-3 flex items-center gap-4">
          <span className="text-xl font-medium tabular-nums">{money(product.price)}</span>
          <a
            href="#reviews"
            className="flex items-center gap-1.5 rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Star aria-hidden className="size-4 fill-amber-400 text-amber-400" />
            <span className="tabular-nums">{product.rating}</span> from {product.reviews} reviews
          </a>
        </div>
        <p className="mt-5 text-base leading-7 text-pretty text-muted-foreground">{product.text}</p>
        <fieldset className="mt-7">
          <legend className="mb-3">
            Color <span className="text-muted-foreground">{shade.name}</span>
          </legend>
          <div className="flex gap-2">
            {product.colors.map((option, i) => (
              <label
                key={option.name}
                title={option.name}
                className="flex size-10 cursor-pointer items-center justify-center rounded-full ring-1 ring-border transition-shadow has-checked:ring-2 has-checked:ring-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring"
              >
                <input
                  type="radio"
                  name={`${id}-color`}
                  aria-label={option.name}
                  className="sr-only"
                  checked={color === i}
                  onChange={() => setColor(i)}
                />
                <span className="size-7 rounded-full shadow-inner" style={{ background: option.value }} />
              </label>
            ))}
          </div>
        </fieldset>
        {product.sizes && (
          <fieldset className="mt-6">
            <legend className="mb-3">Size</legend>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((option) => (
                <label
                  key={option.label}
                  className={cn(
                    "flex h-10 min-w-14 cursor-pointer items-center justify-center rounded-xl px-4 font-medium ring-1 ring-border transition-[background-color,color] has-checked:bg-foreground has-checked:text-background has-focus-visible:ring-2 has-focus-visible:ring-ring",
                    option.left === 0 && "cursor-not-allowed text-muted-foreground line-through opacity-60"
                  )}
                >
                  <input
                    type="radio"
                    name={`${id}-size`}
                    className="sr-only"
                    disabled={option.left === 0}
                    checked={size === option.label}
                    onChange={() => setSize(option.label)}
                  />
                  {option.label}
                </label>
              ))}
            </div>
            {left !== undefined && left < 6 && (
              <p role="status" className="mt-2.5 text-[13px] text-amber-800 dark:text-amber-400">
                Only {left} left in this size
              </p>
            )}
          </fieldset>
        )}
        <div className="mt-7 flex gap-3">
          <div className="flex h-12 items-center rounded-2xl ring-1 ring-border">
            <IconButton label="One less" disabled={count === 1} onClick={() => setCount(count - 1)} className="mx-1">
              <Minus />
            </IconButton>
            <span aria-live="polite" className="w-6 text-center font-medium tabular-nums">
              {count}
            </span>
            <IconButton label="One more" disabled={left !== undefined && count >= left} onClick={() => setCount(count + 1)} className="mx-1">
              <Plus />
            </IconButton>
          </div>
          <button
            type="button"
            onClick={() => {
              onAdd?.({ color: shade.name, size, count })
              setAdded(true)
            }}
            className={cn(
              "flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl px-4 font-medium transition-[background-color,scale] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-99",
              added ? "bg-emerald-600 text-white" : "bg-primary text-primary-foreground hover:bg-primary/85"
            )}
          >
            {added ? (
              <>
                <Check aria-hidden className="size-4.5" />
                In your bag
              </>
            ) : (
              <>
                Add to bag<span className="tabular-nums opacity-70">{money(product.price * count)}</span>
              </>
            )}
          </button>
        </div>
        <ul className="mt-6 space-y-2.5 text-muted-foreground">
          {product.promises.map((promise) => (
            <li key={promise.text} className="flex items-center gap-2.5 [&_svg]:size-4">
              {promise.icon}
              {promise.text}
            </li>
          ))}
        </ul>
        <div className="mt-7 divide-y divide-border/70 border-y border-border/70">
          {product.details.map((detail, i) => (
            <Disclosure
              key={detail.title}
              defaultOpen={i === 0}
              title={<span className="block py-1.5 font-medium">{detail.title}</span>}
              className="py-1.5"
            >
              <p className="pt-1 pb-3 leading-6 text-pretty text-muted-foreground">{detail.text}</p>
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  )
}
