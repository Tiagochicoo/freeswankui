import { Box, GraduationCap, Pencil } from "lucide-react"

import { CareerPath } from "@/components/swank/blocks/career-path"

export default function Demo() {
  return (
    <CareerPath
      title="How I got here"
      stops={[
        {
          role: "Founder",
          place: "Studio Nyholm",
          from: "2022",
          mark: <Pencil />,
          text: "Four people, one long table and a plotter that only works when it is warm.",
          points: [
            "Eleven buildings finished, none of them over budget by more than a door",
            "Taught two apprentices who now have studios of their own",
          ],
        },
        {
          role: "Model maker",
          place: "Lindqvist & Daughters",
          from: "2018",
          to: "2022",
          mark: <Box />,
          text: "Built the small version of everything first, in card, brass and cork.",
          points: ["Ran the workshop and its three laser cutters", "Moved the studio from foam to paper, which burns less and smells better"],
        },
        {
          role: "Student",
          place: "School of Building Arts",
          from: "2013",
          to: "2018",
          mark: <GraduationCap />,
          text: "Learned to draw by hand, then learned when not to.",
        },
      ]}
    />
  )
}
