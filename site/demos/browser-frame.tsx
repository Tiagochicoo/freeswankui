import * as React from "react"
import { ArrowRight, CookingPot, Sunrise } from "lucide-react"

import { BrowserFrame } from "@/components/swank/browser-frame"
import { images } from "../sample-images"

const tabs = [
  { title: "Slow mornings", icon: <Sunrise className="text-orange-600 dark:text-orange-400" />, url: "slowmornings.example" },
  { title: "Recipes", icon: <CookingPot className="text-emerald-700 dark:text-emerald-400" />, url: "slowmornings.example/recipes" },
]
const recipes = [
  { name: "Oat pancakes", time: "20 min", image: images[6] },
  { name: "Baked eggs", time: "25 min", image: images[0] },
  { name: "Plum compote", time: "40 min", image: images[3] },
]

export default function Demo() {
  const [tab, setTab] = React.useState(0)
  return (
    <BrowserFrame url={tabs[tab].url} tabs={tabs} active={tab} onActiveChange={setTab} className="w-full max-w-xl">
      <div className="h-66 bg-[#fbf8f3] text-[#2a211b] dark:bg-[#191512] dark:text-[#f6eee6]">
        <nav aria-label="Sample site" className="flex h-11 items-center gap-4 px-5 text-xs">
          <span className="mr-auto text-sm font-semibold tracking-tight">Slow mornings</span>
          <span className="opacity-75 max-sm:hidden">Letters</span>
          <span className="opacity-75 max-sm:hidden">Recipes</span>
          <span className="rounded-full bg-[#2a211b] px-3 py-1.5 font-medium text-white dark:bg-[#f6eee6] dark:text-[#2a211b]">Subscribe</span>
        </nav>
        {tab === 0 ? (
          <div className="grid grid-cols-[1.15fr_1fr] gap-5 px-5 pb-5">
            <div className="flex flex-col justify-center">
              <p className="text-[11px] font-medium text-[#a8431a] dark:text-[#f0a070]">Letter 48</p>
              <h2 className="mt-1.5 text-xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-[28px]">Breakfast is worth getting up for</h2>
              <p className="mt-2.5 text-xs leading-relaxed opacity-75">A weekly letter about breakfast, sent every Sunday at seven.</p>
              <p className="mt-4 flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold">Read the letter <ArrowRight aria-hidden className="size-3.5" /></p>
            </div>
            <img src={images[0].src} alt={images[0].alt} className="h-50 w-full rounded-xl object-cover shadow-md ring-1 ring-black/5" />
          </div>
        ) : (
          <ul className="grid grid-cols-3 gap-3 px-5 pb-5">
            {recipes.map((recipe) => (
              <li key={recipe.name}>
                <img src={recipe.image.src} alt="" className="h-37 w-full rounded-xl object-cover shadow-sm" />
                <p className="mt-2 text-sm font-semibold tracking-tight">{recipe.name}</p>
                <p className="text-xs opacity-75">{recipe.time}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </BrowserFrame>
  )
}
