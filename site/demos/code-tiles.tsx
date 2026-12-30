import { CodeTiles } from "@/components/swank/code-tiles"

export default function Demo() {
  return (
    <CodeTiles
      className="max-w-3xl"
      files={[
        { path: "chart/sky.ts", lines: 840, changed: 310, agent: "Moss" },
        { path: "chart/stars.json", lines: 1200, changed: 0 },
        { path: "chart/zoom.ts", lines: 320, changed: 44, agent: "Wren" },
        { path: "chart/labels.ts", lines: 410, changed: 180, agent: "Moss" },
        { path: "app/home.tsx", lines: 620, changed: 40, agent: "Fern" },
        { path: "app/logbook.tsx", lines: 530, changed: 0 },
        { path: "app/settings.tsx", lines: 280, changed: 12, agent: "Fern" },
        { path: "server/login.ts", lines: 390, changed: 0 },
        { path: "server/orbit.ts", lines: 460, changed: 150, agent: "Cole" },
        { path: "tests/sky.test.ts", lines: 540, changed: 210, agent: "Wren" },
        { path: "docs/start.md", lines: 260, changed: 0 },
      ]}
    />
  )
}
