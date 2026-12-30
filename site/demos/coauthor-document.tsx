import { CoauthorDocument } from "@/components/swank/coauthor-document"

export default function Demo() {
  return (
    <CoauthorDocument
      className="max-w-3xl"
      title="Opening day plan"
      blocks={[
        { id: "1", text: "The new shop opens beside the old tram depot this spring." },
        {
          id: "2",
          text: "We will open at some point in the morning.",
          edit: { agent: "Quill", text: "Doors open at 8:00, with free coffee until 10:00." },
        },
        {
          id: "3",
          text: "We expect about 200 people on the first day.",
          comment: { agent: "Tally", text: "The last opening brought 260. Plan for 300 rolls." },
        },
        { id: "4", text: "Two bakers start early.", edit: { agent: "Scout", text: "Two bakers start at 4:30 and one helper joins at 7:00." } },
      ]}
    />
  )
}
