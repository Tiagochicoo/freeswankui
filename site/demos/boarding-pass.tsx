import { BoardingPass } from "@/components/swank/boarding-pass"

const trip = {
  flight: "PT 482",
  from: { code: "LIS", city: "Lisbon", time: "09:35" },
  to: { code: "CPH", city: "Copenhagen", time: "14:10" },
  date: "Sat 14 Mar",
  duration: "3h 35m",
  boarding: "08:55",
  gate: "B17",
  terminal: "1",
}

export default function Demo() {
  return (
    <BoardingPass
      airline="Petrel Air"
      status="On time"
      passes={[
        { id: "1", traveler: "Leela Varma", seat: "12A", group: "2", code: "SAMPLE PT482 LIS CPH 12A VARMA", ...trip },
        { id: "2", traveler: "Idris Kaplan", seat: "12B", group: "2", code: "SAMPLE PT482 LIS CPH 12B KAPLAN", ...trip },
      ]}
    />
  )
}
