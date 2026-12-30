"use client"

import * as React from "react"
import { PenLine, Star, ThumbsUp } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type ShopReview = { id: string; name: string; stars: number; title: string; text: string; date: string; helpful: number; bought?: string }

export function ReviewBoard({ reviews: first, className }: { reviews: ShopReview[]; className?: string }) {
  const group = React.useId()
  const [reviews, setReviews] = React.useState(first)
  const [stars, setStars] = React.useState<number>()
  const [voted, setVoted] = React.useState<string[]>([])
  const [writing, setWriting] = React.useState(false)
  const [mine, setMine] = React.useState({ stars: 0, title: "", text: "" })
  const mean = reviews.reduce((sum, review) => sum + review.stars, 0) / reviews.length
  const row = (value: number, size = "size-4") => (
    <span role="img" aria-label={`${value} of 5 stars`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} aria-hidden className={cn(size, i <= Math.round(value) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30")} />
      ))}
    </span>
  )
  const shown = reviews.filter((review) => !stars || review.stars === stars)
  return (
    <section id="reviews" className={cn("mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 text-sm md:grid-cols-[280px_1fr] md:gap-14", className)}>
      <div className="self-start md:sticky md:top-6">
        <h2 className="text-2xl font-semibold tracking-[-0.03em]">What people say</h2>
        <div className="mt-5 flex items-end gap-3">
          <span className="text-5xl leading-none font-semibold tracking-[-0.05em] tabular-nums">{mean.toFixed(1)}</span>
          <span>
            {row(mean)}
            <span className="mt-1 block text-muted-foreground">{reviews.length} reviews</span>
          </span>
        </div>
        <ul className="mt-6 space-y-1">
          {[5, 4, 3, 2, 1].map((value) => {
            const count = reviews.filter((review) => review.stars === value).length
            return (
              <li key={value}>
                <button
                  type="button"
                  aria-pressed={stars === value}
                  aria-label={`${value} stars, ${count} reviews`}
                  disabled={!count}
                  onClick={() => setStars(stars === value ? undefined : value)}
                  className="flex h-8 w-full items-center gap-3 rounded-lg px-2 transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-45 aria-pressed:bg-muted"
                >
                  <span className="w-2 tabular-nums">{value}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-foreground/8">
                    <span
                      className="block h-full rounded-full bg-amber-400 transition-[width] duration-500"
                      style={{ width: `${(count / reviews.length) * 100}%` }}
                    />
                  </span>
                  <span className="w-5 text-right text-muted-foreground tabular-nums">{count}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <SwankButton size="lg" className="mt-6 w-full" aria-expanded={writing} onClick={() => setWriting(!writing)}>
          <PenLine />
          Write a review
        </SwankButton>
      </div>
      <div>
        <Collapse open={writing}>
          <form
            className="mb-6 rounded-3xl bg-muted/50 p-5"
            onSubmit={(event) => {
              event.preventDefault()
              if (!mine.stars) return
              setReviews([{ id: crypto.randomUUID(), name: "You", date: "Just now", helpful: 0, ...mine }, ...reviews])
              setMine({ stars: 0, title: "", text: "" })
              setWriting(false)
              setStars(undefined)
            }}
          >
            <fieldset className="flex items-center gap-3">
              <legend className="sr-only">Stars</legend>
              <span className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <label key={i} className="cursor-pointer rounded-sm p-0.5 has-focus-visible:ring-2 has-focus-visible:ring-ring">
                    <input
                      type="radio"
                      name={group}
                      required
                      aria-label={`${i} stars`}
                      className="sr-only"
                      checked={mine.stars === i}
                      onChange={() => setMine({ ...mine, stars: i })}
                    />
                    <Star
                      aria-hidden
                      className={cn("size-6 transition-colors", i <= mine.stars ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40")}
                    />
                  </label>
                ))}
              </span>
              <span className="text-muted-foreground">
                {["Pick your stars", "Not for me", "Could be better", "Fine", "Good", "Love it"][mine.stars]}
              </span>
            </fieldset>
            <input
              required
              aria-label="Title"
              placeholder="In a few words"
              value={mine.title}
              onChange={(event) => setMine({ ...mine, title: event.target.value })}
              className="mt-4 h-10 w-full rounded-xl bg-background px-3.5 ring-1 ring-border outline-none focus:ring-2 focus:ring-ring dark:bg-input/30"
            />
            <textarea
              required
              aria-label="Review"
              placeholder="What should others know?"
              rows={3}
              value={mine.text}
              onChange={(event) => setMine({ ...mine, text: event.target.value })}
              className="mt-3 w-full resize-none rounded-xl bg-background px-3.5 py-2.5 leading-6 ring-1 ring-border outline-none focus:ring-2 focus:ring-ring dark:bg-input/30"
            />
            <div className="mt-2 flex justify-end gap-2">
              <SwankButton variant="ghost" onClick={() => setWriting(false)}>
                Cancel
              </SwankButton>
              <SwankButton type="submit" variant="primary">
                Post it
              </SwankButton>
            </div>
          </form>
        </Collapse>
        {stars && (
          <p className="mb-4 flex items-center gap-2 text-muted-foreground">
            Only {stars} star reviews
            <button
              type="button"
              onClick={() => setStars(undefined)}
              className="rounded-sm font-medium text-foreground underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Show all
            </button>
          </p>
        )}
        <ul className="divide-y divide-border/70">
          {shown.map((review) => {
            const on = voted.includes(review.id)
            return (
              <li key={review.id} className="py-6 transition-opacity duration-400 first:pt-0 starting:opacity-0">
                <div className="flex items-center gap-3">
                  <SwankAvatar name={review.name} className="size-9" />
                  <div className="flex-1">
                    <p className="font-medium">{review.name}</p>
                    <p className="text-[13px] text-muted-foreground">{review.bought ? `Bought ${review.bought}` : review.date}</p>
                  </div>
                  {row(review.stars, "size-3.5")}
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-[-0.01em]">{review.title}</h3>
                <p className="mt-1.5 leading-6.5 text-pretty text-muted-foreground">{review.text}</p>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setVoted(on ? voted.filter((id) => id !== review.id) : [...voted, review.id])}
                  className="mt-3 flex h-8 items-center gap-2 rounded-full px-3 text-[13px] text-muted-foreground ring-1 ring-border transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground aria-pressed:text-background"
                >
                  <ThumbsUp aria-hidden className="size-3.5" />
                  Helpful<span className="tabular-nums">{review.helpful + (on ? 1 : 0)}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
