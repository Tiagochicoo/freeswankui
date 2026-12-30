import * as React from "react"

import { type HotelRoom, type HotelStay, StayBoard } from "@/components/swank/stay-board"

export default function Demo() {
  const [rooms, setRooms] = React.useState<HotelRoom[]>([
    { id: "101", name: "Room 101", type: "Double" },
    { id: "102", name: "Room 102", type: "Double", clean: false },
    { id: "103", name: "Room 103", type: "Twin" },
    { id: "201", name: "Room 201", type: "Family" },
    { id: "202", name: "Room 202", type: "Double" },
    { id: "203", name: "Room 203", type: "Suite" },
  ])
  const [stays, setStays] = React.useState<HotelStay[]>([
    { id: "a", room: "101", guest: "Beck", from: 0, nights: 3, state: "here" },
    { id: "b", room: "101", guest: "Okoye", from: 4, nights: 4 },
    { id: "c", room: "102", guest: "Reed", from: -2, nights: 4, state: "gone" },
    { id: "d", room: "102", guest: "Stone", from: 2, nights: 2 },
    { id: "e", room: "103", guest: "Kaplan family", from: 1, nights: 5, state: "here" },
    { id: "f", room: "103", guest: "Tanabe", from: 7, nights: 3 },
    { id: "g", room: "201", guest: "Varma", from: 2, nights: 4 },
    { id: "h", room: "202", guest: "New shower", from: 0, nights: 5, state: "blocked" },
    { id: "i", room: "202", guest: "Pinto", from: 6, nights: 5 },
    { id: "j", room: "203", guest: "Nyholm wedding", from: 4, nights: 3 },
  ])
  return (
    <div className="w-full max-w-4xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <StayBoard rooms={rooms} onRoomsChange={setRooms} stays={stays} onStaysChange={setStays} start={new Date(2027, 5, 14)} today={2} />
    </div>
  )
}
