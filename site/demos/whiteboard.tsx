import { type Board, Whiteboard } from "@/components/swank/blocks/whiteboard"

const board: Board = {
  things: [
    { id: "q", type: "note", x: 20, y: 40, width: 168, height: 168, color: "yellow", author: "Mina", text: "Why do people leave on day two?" },
    {
      id: "n1",
      type: "note",
      x: 20,
      y: 236,
      width: 168,
      height: 168,
      color: "pink",
      author: "Kenji",
      text: "They import a file, then nothing tells them what to do next",
    },
    { id: "a", type: "shape", x: 292, y: 74, width: 140, height: 84, kind: "rectangle", tone: "blue", text: "Import a file" },
    { id: "b", type: "shape", x: 292, y: 244, width: 140, height: 116, kind: "diamond", tone: "amber", text: "Any errors?" },
    { id: "c", type: "shape", x: 540, y: 74, width: 150, height: 84, kind: "rectangle", tone: "green", text: "Show three ideas" },
    { id: "d", type: "shape", x: 540, y: 262, width: 150, height: 84, kind: "rectangle", tone: "red", text: "Offer a fix" },
    { id: "s", type: "shape", x: 780, y: 150, width: 120, height: 120, kind: "cylinder", tone: "violet", text: "Saved work" },
  ],
  arrows: [
    { id: "1", from: "a", to: "b" },
    { id: "2", from: "b", to: "c", label: "No" },
    { id: "3", from: "b", to: "d", label: "Yes", dashed: true },
    { id: "4", from: "c", to: "s" },
    { id: "5", from: "d", to: "s" },
  ],
  strokes: [
    {
      id: "i",
      kind: "pen",
      color: "#f43f5e",
      size: 5,
      points: Array.from({ length: 76 }, (_, i) => [
        615 + Math.cos(i / 11.5 - 2) * (98 + i / 12),
        116 + Math.sin(i / 11.5 - 2) * (62 + i / 16),
        0.4 + 0.5 * Math.sin((i / 75) * Math.PI),
      ]),
    },
  ],
  pins: [
    {
      id: "p",
      x: 720,
      y: 58,
      comments: [
        { id: "1", author: "Priya Nair", time: "9:41", body: "Can we test this with five people first?" },
        { id: "2", author: "Kenji Mori", time: "9:44", body: "I can set it up for Thursday." },
      ],
    },
  ],
}
const people = [
  { id: "mina", name: "Mina Okoye", color: "#7c3aed", detail: "Moving notes", x: 210, y: 180 },
  { id: "kenji", name: "Kenji Mori", color: "#0369a1", detail: "Drawing", x: 706, y: 360, message: "What about offline?" },
  { id: "tom", name: "Tom Reed", color: "#047857", away: true },
]
export default function Demo() {
  return <Whiteboard defaultBoard={board} people={people} />
}
