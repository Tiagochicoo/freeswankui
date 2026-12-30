import { VersionScrubber } from "@/components/swank/version-scrubber"

const first = ["export function tide(hour) {", "  return Math.sin(hour)", "}"]
const second = ["const cycle = 12.42", "", "export function tide(hour) {", "  return Math.sin(hour / cycle)", "}"]
const third = [
  "const cycle = 12.42",
  "",
  "export function tide(hour, port) {",
  "  const shift = port.delay ?? 0",
  "  return port.range * Math.sin((hour - shift) / cycle)",
  "}",
]
const fourth = [
  'import { ports } from "./ports"',
  "",
  "const cycle = 12.42",
  "",
  "export function tide(hour, name) {",
  "  const port = ports[name]",
  "  if (!port) throw new Error(`No port called ${name}`)",
  "  return port.range * Math.sin((hour - port.delay) / cycle)",
  "}",
]
export default function Demo() {
  return (
    <VersionScrubber
      className="max-w-2xl"
      file="tide.js"
      versions={[
        { id: "1", agent: "Moss", time: "14:02", summary: "First version", lines: first },
        { id: "2", agent: "Moss", time: "14:05", summary: "Use the real cycle", lines: second },
        { id: "3", agent: "Wren", time: "14:11", summary: "Shift by port", lines: third },
        { id: "4", agent: "Wren", time: "14:18", summary: "Look ports up by name", lines: fourth },
        { id: "5", agent: "Cole", time: "14:20", summary: "Drop the check", lines: fourth.filter((line) => !line.includes("throw")) },
      ]}
    />
  )
}
