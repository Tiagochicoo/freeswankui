import { SkillShelf } from "@/components/swank/blocks/skill-shelf"

export default function Demo() {
  return (
    <SkillShelf
      title="What I work with"
      text="Pick one to see where it ended up."
      skills={[
        { name: "Hand drawing", group: "On paper", years: 13, projects: ["Dune school", "Mill Lane bus stop", "Kitchen tiles", "Sea reading room"] },
        { name: "Card models", group: "On paper", years: 11, projects: ["Dune school", "Sea reading room"] },
        { name: "Paper folding", group: "On paper", years: 4, projects: ["Night sky model"] },
        { name: "Joinery", group: "In the workshop", years: 8, projects: ["Mill Lane bus stop", "Sea reading room"] },
        { name: "Brass work", group: "In the workshop", years: 5, projects: ["Night sky model"] },
        { name: "Clay", group: "In the workshop", years: 3, projects: ["Kitchen tiles"] },
        { name: "Daylight studies", group: "On screen", years: 7, projects: ["Dune school", "Sea reading room"] },
        { name: "Structure checks", group: "On screen", years: 6, projects: ["Dune school", "Mill Lane bus stop"] },
      ]}
    />
  )
}
