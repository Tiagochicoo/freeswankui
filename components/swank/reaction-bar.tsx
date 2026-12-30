"use client"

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
  const item =
    "group flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4 [&_svg]:transition-transform active:[&_svg]:scale-75"
  return (
    <div role="group" aria-label="Reactions" className={cn("inline-flex rounded-full bg-card p-1 shadow-xs ring-1 ring-border/70", className)}>
      <button
        type="button"
        aria-label="Like"
        aria-pressed={liked}
        onClick={onLike}
        className={cn(item, liked && "text-rose-600 hover:text-rose-600 dark:text-rose-400")}
      >
        <Heart className={cn(liked && "scale-110 fill-current")} />
        <RollingNumber value={likes} />
      </button>
      <button type="button" aria-label="Comment" onClick={onComment} className={item}>
        <MessageCircle />
        <RollingNumber value={comments} />
      </button>
      <button
        type="button"
        aria-label="Repost"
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
