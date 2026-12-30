import { Letters } from "@/components/swank/letters"

export default function Demo() {
  return (
    <Letters text="Every letter on its own" className="text-center text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
      {(letter, index, count) => (
        <span key={index} className="inline-block transition-transform duration-300 hover:-translate-y-2" style={{ color: `oklch(0.62 0.19 ${260 + (index / count) * 100})` }}>{letter}</span>
      )}
    </Letters>
  )
}
