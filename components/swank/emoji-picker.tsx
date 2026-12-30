"use client"

import * as React from "react"
import { Coffee, Hand, Heart, Leaf, Lightbulb, Search, Smile, Trophy } from "lucide-react"

import { cn } from "@/lib/utils"

type Emoji = { char: string; name: string; toned: boolean }

// A star after the name marks an emoji that comes in skin tones.
const source: [string, string][] = [
  [
    "Faces",
    "😀 grinning|😃 happy|😄 laughing eyes|😁 beaming|😆 laughing hard|😅 relieved sweat|🤣 rolling with laughter|😂 tears of joy|🙂 slight smile|🙃 upside down|😉 wink|😊 blush|😇 angel halo|🥰 in love hearts|😍 heart eyes|🤩 star struck|😘 kiss|😋 yummy|😛 tongue|😜 cheeky wink|🤪 silly|🤗 hug|🤭 giggle|🤫 quiet shush|🤔 thinking|🫡 salute|🤐 zipped mouth|🤨 raised eyebrow|😐 neutral|😶 no mouth|😏 smirk|😒 unamused|🙄 eye roll|😬 grimace|😌 calm relieved|😔 sad pensive|😪 sleepy|😴 asleep|😷 mask|🤒 fever ill|🤕 hurt bandage|🥵 hot|🥶 cold freezing|🥴 dizzy woozy|🤯 mind blown|🤠 cowboy|🥳 party|😎 cool sunglasses|🤓 nerd|🧐 monocle inspect|😕 confused|😟 worried|😮 surprised|😳 flushed|🥺 pleading|😢 crying|😭 sobbing|😱 scream fear|😓 cold sweat|😩 weary|😤 huffing proud|😡 angry|💀 skull|💩 poop|🤖 robot|👻 ghost|👽 alien",
  ],
  [
    "People",
    "👋 wave hello*|✋ raised hand stop*|🖖 long life*|👌 ok*|🤌 pinched fingers*|✌️ peace victory|🤞 fingers crossed luck*|🤟 love sign*|🤘 rock horns*|🤙 call me*|👈 point left*|👉 point right*|👆 point up*|👇 point down*|👍 thumbs up yes*|👎 thumbs down no*|✊ fist*|👊 punch fist bump*|👏 clap applause*|🙌 raised hands hooray*|👐 open hands*|🤝 handshake deal*|🙏 thanks please*|✍️ writing hand|💅 nail polish*|💪 strong muscle*|👀 eyes look|🧠 brain|👶 baby*|🧒 child*|🧑 person*|👵 grandmother*|👴 grandfather*|🙋 raising hand question*|🤷 shrug*|🤦 facepalm*|🧑‍💻 developer coder|🧑‍🍳 cook chef|🧑‍🎨 artist painter|🧑‍🚀 astronaut|💃 dancing*|🏃 running*|🧘 yoga meditate*",
  ],
  [
    "Nature",
    "🐶 dog|🐱 cat|🐭 mouse|🐰 rabbit bunny|🦊 fox|🐻 bear|🐼 panda|🐨 koala|🦁 lion|🐮 cow|🐷 pig|🐸 frog|🐵 monkey|🐔 chicken|🐧 penguin|🐦 bird|🦉 owl|🦄 unicorn|🐝 bee|🦋 butterfly|🐌 snail|🐞 ladybug|🐢 turtle|🐙 octopus|🐬 dolphin|🐳 whale|🦈 shark|🐘 elephant|🦒 giraffe|🌵 cactus|🌲 pine tree|🌴 palm tree|🌱 seedling grow|🍀 clover luck|🍁 maple leaf autumn|🍄 mushroom|🌸 cherry blossom|🌹 rose|🌻 sunflower|🌍 earth world|🌙 moon|⭐ star|✨ sparkles|⚡ lightning fast|🔥 fire hot|🌈 rainbow|☀️ sun|⛅ cloudy|🌧️ rain|❄️ snow|🌊 wave sea",
  ],
  [
    "Food",
    "🍎 apple|🍐 pear|🍊 orange|🍋 lemon|🍌 banana|🍉 watermelon|🍇 grapes|🍓 strawberry|🍒 cherries|🍑 peach|🥭 mango|🍍 pineapple|🥝 kiwi|🍅 tomato|🥑 avocado|🥦 broccoli|🌽 corn|🥕 carrot|🥐 croissant|🍞 bread|🧀 cheese|🥚 egg|🥞 pancakes|🍔 burger|🍟 fries|🍕 pizza|🌮 taco|🥗 salad|🍝 pasta spaghetti|🍜 noodles ramen|🍣 sushi|🍚 rice|🍦 ice cream|🍩 donut|🍪 cookie|🎂 birthday cake|🍫 chocolate|🍿 popcorn|☕ coffee|🍵 tea|🥛 milk|🍺 beer|🍷 wine|🥂 cheers toast|🧃 juice",
  ],
  [
    "Activities",
    "⚽ football soccer|🏀 basketball|🏈 american football|⚾ baseball|🎾 tennis|🏐 volleyball|🏓 table tennis|🥊 boxing|⛳ golf|🎣 fishing|🎿 ski|🏆 trophy winner|🥇 gold medal first|🎯 target goal|🎲 dice game|🎮 video game|🧩 puzzle|🎨 art paint|🎭 theater|🎤 microphone sing|🎧 headphones music|🎸 guitar|🎹 piano|🥁 drum|🎬 film movie|🎉 celebrate party|🎊 confetti|🎈 balloon|🎁 gift present|🚗 car|🚕 taxi|🚌 bus|🚲 bicycle bike|✈️ plane travel|🚀 rocket launch|🚁 helicopter|⛵ sailboat|🚂 train|🏠 house home|🏢 office|🏖️ beach holiday|⛰️ mountain|🏕️ camping|🗺️ map",
  ],
  [
    "Things",
    "⌚ watch|📱 phone|💻 laptop|⌨️ keyboard|🖨️ printer|📷 camera|🔋 battery|💡 idea light bulb|🔦 flashlight|📚 books|📖 reading book|✏️ pencil|📝 notes memo|📌 pin|📎 paperclip|✂️ scissors|📅 calendar date|📈 chart up growth|📉 chart down|📊 bar chart|📦 package box|✉️ mail letter|📣 announcement megaphone|🔔 bell alert|🔑 key|🔒 lock secure|🔨 hammer|🔧 wrench fix|⚙️ settings gear|🧲 magnet|🧪 test tube experiment|🔬 microscope|🔭 telescope|💊 pill medicine|🧹 broom clean|🛒 shopping cart|💰 money bag|💳 credit card|💎 gem diamond|⏰ alarm clock|⏳ waiting hourglass|🗑️ trash delete",
  ],
  [
    "Signs",
    "❤️ red heart love|🧡 orange heart|💛 yellow heart|💚 green heart|💙 blue heart|💜 purple heart|🖤 black heart|🤍 white heart|💔 broken heart|💯 hundred perfect|✅ done check|☑️ checked box|❌ cross no|❓ question|❗ exclamation|⚠️ warning|🚫 forbidden|⛔ no entry stop|💬 speech message|💭 thought|💤 sleep|♻️ recycle|🔁 repeat|➕ plus add|➖ minus|🔴 red circle|🟠 orange circle|🟡 yellow circle|🟢 green circle|🔵 blue circle|🟣 purple circle|⚫ black circle|⚪ white circle|🏁 finish flag|🚩 red flag|🔗 link|🆕 new|🆗 ok button|🔝 top",
  ],
]
const emojiGroups = source.map(([label, line]) => ({
  label,
  emojis: line.split("|").map((entry): Emoji => {
    const cut = entry.indexOf(" ")
    return { char: entry.slice(0, cut), name: entry.slice(cut + 1).replace("*", ""), toned: entry.endsWith("*") }
  }),
}))
const tones = ["", "🏻", "🏼", "🏽", "🏾", "🏿"]
const toneNames = ["No tone", "Light", "Medium light", "Medium", "Medium dark", "Dark"]
const glyphs = [Smile, Hand, Leaf, Coffee, Trophy, Lightbulb, Heart]
const perRow = 8

export type EmojiPickerProps = {
  onSelect: (emoji: string) => void
  /** Emojis used before, newest first. They fill the first row. */
  recent?: string[]
  /** 0 is no tone, 1 is the lightest and 5 the darkest. */
  tone?: number
  onToneChange?: (tone: number) => void
  /** Puts the keyboard in the search field right away. */
  autoFocus?: boolean
  className?: string
}

export function EmojiPicker({ onSelect, recent = [], tone: given, onToneChange, autoFocus, className }: EmojiPickerProps) {
  const id = React.useId()
  const scroller = React.useRef<HTMLDivElement>(null)
  const search = React.useRef<HTMLInputElement>(null)
  const [query, setQuery] = React.useState("")
  const [ownTone, setOwnTone] = React.useState(0)
  const [seen, setSeen] = React.useState(emojiGroups[0].label)
  const [near, setNear] = React.useState<Emoji>()
  const tone = given ?? ownTone
  const draw = (emoji: Emoji) => emoji.char + (emoji.toned ? tones[tone] : "")
  const wanted = query.trim().toLowerCase()
  const all = emojiGroups.flatMap((group) => group.emojis)
  const lately = recent
    .slice(0, perRow)
    .map((char) => all.find((emoji) => emoji.char === char || (emoji.toned && char.startsWith(emoji.char))) ?? { char, name: "recent", toned: false })
  const find = (text: string) => {
    const starts = all.filter((emoji) => emoji.char === text || emoji.name.split(" ").some((word) => word.startsWith(wanted)) || emoji.name.startsWith(wanted))
    return starts.length ? starts : all.filter((emoji) => emoji.name.includes(wanted))
  }
  const shown = wanted
    ? [
        {
          label: "Results",
          emojis: find(query.trim()),
        },
      ]
    : [...(lately.length ? [{ label: "Used lately", emojis: lately }] : []), ...emojiGroups]

  React.useEffect(() => {
    if (autoFocus) search.current?.focus()
  }, [autoFocus])

  const cells = () => [...(scroller.current?.querySelectorAll<HTMLElement>("[data-emoji]") ?? [])]
  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    const list = cells()
    const at = list.indexOf(event.currentTarget)
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (step) {
      event.preventDefault()
      return list[at + step]?.focus()
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
    event.preventDefault()
    // Rows are not all full, so go by where the cells are drawn.
    const here = event.currentTarget.getBoundingClientRect()
    const down = event.key === "ArrowDown"
    const next = (down ? list.slice(at + 1) : list.slice(0, at).reverse()).filter((cell) => Math.abs(cell.getBoundingClientRect().top - here.top) > 4)
    const row = next[0]?.getBoundingClientRect().top
    if (row === undefined) return down ? undefined : search.current?.focus()
    next
      .filter((cell) => Math.abs(cell.getBoundingClientRect().top - row) < 4)
      .sort((a, b) => Math.abs(a.getBoundingClientRect().left - here.left) - Math.abs(b.getBoundingClientRect().left - here.left))[0]
      .focus()
  }

  return (
    <div
      className={cn(
        "flex h-90 w-80 max-w-full flex-col overflow-hidden rounded-2xl bg-popover text-[13px] text-popover-foreground shadow-xs ring-1 ring-border/70",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-foreground/8 px-3">
        <Search aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
        <input
          ref={search}
          type="search"
          aria-label="Search emoji"
          placeholder="Search emoji"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            scroller.current?.scrollTo({ top: 0 })
          }}
          onKeyDown={(event) => {
            const first = shown[0].emojis[0]
            if (event.key === "ArrowDown") {
              event.preventDefault()
              cells()[0]?.focus()
            } else if (event.key === "Enter" && wanted && first) {
              event.preventDefault()
              onSelect(draw(first))
            }
          }}
          className="h-11 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground pointer-coarse:text-base [&::-webkit-search-cancel-button]:hidden"
        />
      </div>
      {!wanted && (
        <div className="flex justify-between border-b border-foreground/8 px-2 py-1">
          {emojiGroups.map(({ label }, i) => {
            const Glyph = glyphs[i]
            return (
              <button
                key={label}
                type="button"
                aria-label={label}
                aria-current={seen === label || undefined}
                onClick={() => {
                  const box = scroller.current!
                  const part = box.querySelector<HTMLElement>(`[data-group="${label}"]`)!
                  box.scrollTo({ top: part.offsetTop, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
                }}
                className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors outline-none hover:bg-foreground/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current]:bg-foreground/8 aria-[current]:text-foreground"
              >
                <Glyph aria-hidden className="size-4" />
              </button>
            )
          })}
        </div>
      )}
      <div
        ref={scroller}
        onScroll={(event) => {
          const box = event.currentTarget
          const parts = [...box.querySelectorAll<HTMLElement>("[data-group]")].filter((part) =>
            emojiGroups.some((group) => group.label === part.dataset.group)
          )
          const past = parts.filter((part) => part.offsetTop <= box.scrollTop + 24)
          if (parts.length) setSeen((past.at(-1) ?? parts[0]).dataset.group!)
        }}
        className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-2"
      >
        {shown.map((group, g) => (
          <section key={group.label} data-group={group.label} aria-labelledby={`${id}-${g}`}>
            <h3
              id={`${id}-${g}`}
              className="sticky top-0 z-10 bg-popover/95 px-1 pt-2.5 pb-1 text-[11px] leading-4 font-medium text-muted-foreground"
            >
              {group.label}
            </h3>
            <div className="grid grid-cols-8">
              {group.emojis.map((emoji, i) => (
                <button
                  key={emoji.char + i}
                  type="button"
                  data-emoji
                  tabIndex={g === 0 && i === 0 ? 0 : -1}
                  aria-label={emoji.name}
                  onKeyDown={onKeyDown}
                  onFocus={() => setNear(emoji)}
                  onPointerEnter={() => setNear(emoji)}
                  onClick={() => onSelect(draw(emoji))}
                  className="flex aspect-square cursor-pointer items-center justify-center rounded-lg text-[22px] leading-none transition-[background-color,scale] duration-150 outline-none hover:bg-foreground/6 focus-visible:bg-foreground/6 focus-visible:ring-2 focus-visible:ring-ring active:scale-85 motion-reduce:transition-none"
                >
                  {draw(emoji)}
                </button>
              ))}
            </div>
          </section>
        ))}
        {!shown[0].emojis.length && <p className="px-4 py-14 text-center text-muted-foreground">No emoji is called "{query}".</p>}
      </div>
      <footer className="flex h-12 shrink-0 items-center gap-2.5 border-t border-foreground/8 px-3">
        <span aria-hidden className="text-2xl leading-none">
          {near ? draw(near) : "👋"}
        </span>
        <span className="min-w-0 flex-1 truncate text-muted-foreground first-letter:uppercase">{near?.name ?? "Pick one"}</span>
        <button
          type="button"
          aria-label={`Skin tone: ${toneNames[tone]}. Press for the next one.`}
          onClick={() => {
            const next = (tone + 1) % tones.length
            setOwnTone(next)
            onToneChange?.(next)
          }}
          className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-xl leading-none outline-none hover:bg-foreground/6 focus-visible:ring-2 focus-visible:ring-ring"
        >
          {"✋" + tones[tone]}
        </button>
      </footer>
    </div>
  )
}
