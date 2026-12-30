import { ReviewBoard } from "@/components/swank/blocks/review-board"

export default function Demo() {
  return (
    <ReviewBoard
      reviews={[
        {
          id: "1",
          name: "Ana Beck",
          stars: 5,
          bought: "Fern, standard",
          date: "May",
          helpful: 31,
          title: "The cat approves",
          text: "It arrived on a Friday. By Saturday I had to ask for permission to sit in my own chair.",
        },
        {
          id: "2",
          name: "Tom Reed",
          stars: 4,
          bought: "Rust, low",
          date: "April",
          helpful: 12,
          title: "Lower than I expected",
          text: "Lovely wool, lovely legs. I would pick the standard height next time, my knees are not twenty anymore.",
        },
        {
          id: "3",
          name: "Leela Varma",
          stars: 5,
          bought: "Plum, tall",
          date: "April",
          helpful: 9,
          title: "They fixed it for free",
          text: "The movers broke a leg. A new one came with a note and a tiny bottle of oil.",
        },
        {
          id: "4",
          name: "Ryo Tanabe",
          stars: 5,
          bought: "Lake, standard",
          date: "March",
          helpful: 4,
          title: "I read again",
          text: "Eleven books since January. I blame the chair.",
        },
        {
          id: "5",
          name: "Romy Keller",
          stars: 2,
          bought: "Fern, low",
          date: "March",
          helpful: 7,
          title: "Too wide for my hallway",
          text: "Beautiful, but measure your door first. The return was easy.",
        },
      ]}
    />
  )
}
