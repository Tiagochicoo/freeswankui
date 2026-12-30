import { Letters } from "@/components/swank/letters"

export default function Demo() {
  return (
    <Letters text="Every letter on its own" className="py-10 text-center text-4xl leading-[1.08] font-semibold tracking-[-0.045em] text-balance sm:text-7xl">
      {(letter, index, count) => (
        <span
          key={index}
          className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.3,1.8,0.5,1)] hover:-translate-y-[0.14em] hover:duration-150 motion-reduce:transform-none"
          style={{ color: `oklch(0.6 0.19 ${262 + (index / count) * 90})` }}
        >
          {letter}
        </span>
      )}
    </Letters>
  )
}
