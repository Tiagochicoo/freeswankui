"use client"

import * as React from "react"
import { Heart, MessageCircle, Repeat2, Send } from "lucide-react"

import { cn } from "@/lib/utils"

export type ReactionBarProps = {
  likes: number
  comments: number
  reposts: number
  liked?: boolean
  reposted?: boolean
  onLike: () => void
  onRepost: () => void
  onComment?: () => void
  onShare?: () => void
  className?: string
}

/** Digits slide up when the number changes. */
export function RollingNumber({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("inline-flex h-[1lh] overflow-hidden tabular-nums", className)}>
      <span className="sr-only">{value}</span>
      {value
        .toLocaleString("en-US")
        .split("")
        .map((digit, i, all) =>
          /\d/.test(digit) ? (
            <span
              key={all.length - i}
              aria-hidden
              className="flex flex-col transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `translateY(-${digit}lh)` }}
            >
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          ) : (
            <span key={all.length - i} aria-hidden>
              {digit}
            </span>
          )
        )}
    </span>
  )
}

export function ReactionBar({ likes, comments, reposts, liked, reposted, onLike, onRepost, onComment, onShare, className }: ReactionBarProps) {
  const [burst, setBurst] = React.useState(0)
  const item =
    "group flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4 cursor-pointer pointer-coarse:h-10 [&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-[cubic-bezier(0.2,1.8,0.4,1)] active:[&_svg]:scale-75"
  return (
    <div role="group" aria-label="Reactions" className={cn("inline-flex rounded-full bg-card p-1 shadow-xs ring-1 ring-border/70", className)}>
      <button
        type="button"
        aria-label={`Like, ${likes.toLocaleString("en-US")}`}
        aria-pressed={liked}
        onClick={() => {
          setBurst(burst + 1)
          onLike()
        }}
        className={cn(item, liked && "text-rose-600 hover:text-rose-600 dark:text-rose-400")}
      >
        <span aria-hidden className="relative flex">
          <Heart className={cn(liked && "scale-110 fill-current")} />
          {burst > 0 && liked && (
            <span key={burst} className="pointer-events-none absolute inset-0 motion-reduce:hidden">
              <style href="swank-burst" precedence="default">
                {"@keyframes swank-burst{0%{opacity:1;transform:rotate(var(--turn)) translateY(-6px) scale(1)}100%{opacity:0;transform:rotate(var(--turn)) translateY(-19px) scale(.2)}}"}
              </style>
              {Array.from({ length: 8 }, (_, i) => (
                <span
                  key={i}
                  className="absolute top-1/2 left-1/2 -mt-0.5 -ml-0.5 size-1 animate-[swank-burst_550ms_cubic-bezier(0.2,0.8,0.3,1)_both] rounded-full odd:bg-rose-500 even:bg-amber-400"
                  style={{ "--turn": `${i * 45}deg` } as React.CSSProperties}
                />
              ))}
            </span>
          )}
        </span>
        <RollingNumber value={likes} />
      </button>
      <button type="button" aria-label={`Comment, ${comments.toLocaleString("en-US")}`} onClick={onComment} className={item}>
        <MessageCircle />
        <RollingNumber value={comments} />
      </button>
      <button
        type="button"
        aria-label={`Repost, ${reposts.toLocaleString("en-US")}`}
        aria-pressed={reposted}
        onClick={onRepost}
        className={cn(item, reposted && "text-emerald-700 hover:text-emerald-700 dark:text-emerald-400")}
      >
        <Repeat2 />
        <RollingNumber value={reposts} />
      </button>
      <button type="button" aria-label="Share" onClick={onShare} className={item}>
        <Send />
      </button>
    </div>
  )
}
