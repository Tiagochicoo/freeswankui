import { CurveMarquee } from "@/components/swank/curve-marquee"

export default function Demo() {
  return (
    <div className="w-full max-w-3xl">
      <CurveMarquee text="Take the long way home" />
      <CurveMarquee text="Now boarding" ribbon bend={-0.4} speed={-4} className="-mt-6 text-indigo-600 dark:text-indigo-400" />
    </div>
  )
}
