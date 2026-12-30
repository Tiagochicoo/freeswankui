import { ProjectStories } from "@/components/swank/blocks/project-stories"

export default function Demo() {
  return (
    <ProjectStories
      title="Selected work"
      stories={[
        {
          title: "A school in the dunes",
          text: "Six rooms, one long roof, sand in every shoe.",
          year: "2026",
          kind: "Buildings",
          href: "#dunes",
          scene: "dunes",
          palette: "dawn",
        },
        {
          title: "The bus stop on Mill Lane",
          text: "Dry on both sides, whatever the wind does.",
          year: "2025",
          kind: "Small things",
          href: "#stop",
          scene: "arches",
          palette: "clay",
        },
        {
          title: "Reading room by the sea",
          text: "You hear the water, never the visitors.",
          year: "2024",
          kind: "Buildings",
          href: "#sea",
          scene: "sea",
          palette: "tide",
        },
        {
          title: "Tiles for a kitchen",
          text: "Forty patterns, all from one stamp.",
          year: "2023",
          kind: "Small things",
          href: "#tiles",
          scene: "tiles",
          palette: "moss",
        },
        {
          title: "A model of the night sky",
          text: "Brass, thread and a very slow motor.",
          year: "2022",
          kind: "Models",
          href: "#night",
          scene: "orbits",
          palette: "night",
        },
      ]}
    />
  )
}
