import { Aperture, AudioLines, Box, Citrus, Mountain, Origami, Spool, Wind } from "lucide-react"

import { type LogoItem, LogoStrip } from "@/components/swank/blocks/logo-strip"

const logos: LogoItem[] = [
  { name: "Nordlys", mark: <Aperture /> },
  { name: "Pomelo", mark: <Citrus /> },
  { name: "Drumlin", mark: <Mountain /> },
  { name: "Oddfold", mark: <Origami /> },
  { name: "Kitewell", mark: <Wind /> },
  { name: "Saltbox", mark: <Box /> },
  { name: "Murmur", mark: <AudioLines /> },
  { name: "Threadneedle", mark: <Spool /> },
]
export default function Demo() {
  return (
    <div className="w-full">
      <LogoStrip title="In the kitchen drawer of 900 teams" logos={logos} />
      <LogoStrip still title="The same names, standing still" logos={logos} />
    </div>
  )
}
