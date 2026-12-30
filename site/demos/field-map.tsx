import * as React from "react"

import { type FarmField, type FieldLayer, FieldMap } from "@/components/swank/field-map"

const start: FarmField[] = [
  {
    id: "a",
    name: "Long Acre",
    crop: "Wheat",
    color: "oklch(0.79 0.12 88)",
    size: 8.4,
    points: [
      [4, 5],
      [37, 4],
      [34, 31],
      [5, 34],
    ],
    rows: 86,
    water: 0.44,
    growth: 0.92,
    next: "Harvest on Thursday, if it stays dry",
  },
  {
    id: "b",
    name: "Mill Field",
    crop: "Potatoes",
    color: "oklch(0.56 0.11 140)",
    size: 5.1,
    points: [
      [41, 4],
      [66, 5],
      [64, 27],
      [38, 31],
    ],
    rows: 12,
    water: 0.24,
    growth: 0.58,
    next: "Water before the weekend",
  },
  {
    id: "c",
    name: "The Corner",
    crop: "Lavender",
    color: "oklch(0.62 0.12 300)",
    size: 2.3,
    points: [
      [70, 5],
      [96, 7],
      [95, 24],
      [68, 27],
    ],
    rows: 0,
    water: 0.38,
    growth: 0.75,
    next: "Cut in ten days",
  },
  {
    id: "d",
    name: "Lower Bank",
    crop: "Beets",
    color: "oklch(0.5 0.13 15)",
    size: 6.7,
    points: [
      [5, 43],
      [31, 40],
      [35, 66],
      [5, 66],
    ],
    rows: 40,
    water: 0.71,
    growth: 0.36,
    next: "Check for leaf spots",
  },
  {
    id: "e",
    name: "Oak Side",
    crop: "Clover",
    color: "oklch(0.68 0.14 150)",
    size: 7.2,
    points: [
      [70, 36],
      [96, 33],
      [96, 65],
      [58, 66],
      [59, 55],
    ],
    rows: 68,
    water: 0.6,
    growth: 0.18,
    next: "Rest until spring",
  },
]

export default function Demo() {
  const [fields, setFields] = React.useState(start)
  const [field, setField] = React.useState("b")
  const [layer, setLayer] = React.useState<FieldLayer>("crop")
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <FieldMap
        fields={fields}
        value={field}
        onValueChange={setField}
        layer={layer}
        onLayerChange={setLayer}
        onWater={(one) =>
          setFields(
            fields.map((other) =>
              other === one ? { ...one, watering: !one.watering, water: one.watering ? one.water : Math.min(0.9, one.water + 0.35) } : other
            )
          )
        }
      >
        <path d="M-2 38 C20 36 34 37 50 33 C66 29 80 30 102 28" fill="none" stroke="oklch(0.8 0.03 80)" strokeWidth={3} className="dark:opacity-40" />
        <path d="M50 33 C52 44 46 58 47 72" fill="none" stroke="oklch(0.8 0.03 80)" strokeWidth={2.4} className="dark:opacity-40" />
        <ellipse cx={41} cy={51} rx={4} ry={6.5} fill="oklch(0.68 0.09 230)" className="dark:opacity-60" />
        <g className="dark:brightness-75">
          <rect x={52} y={39} width={9} height={6} fill="oklch(0.52 0.14 30)" />
          <path d="M52 42 H61" stroke="#000" strokeOpacity={0.25} strokeWidth={0.5} />
          <rect x={53} y={47} width={5} height={4} fill="oklch(0.6 0.02 250)" />
        </g>
        {[
          [64, 40],
          [66, 45],
          [38, 61],
          [40, 64],
          [99, 29],
          [36, 36],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r={1.9} fill="oklch(0.45 0.1 145)" />
        ))}
      </FieldMap>
    </div>
  )
}
