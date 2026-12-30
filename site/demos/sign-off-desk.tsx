import { SignOffDesk } from "@/components/swank/sign-off-desk"

export default function Demo() {
  return (
    <SignOffDesk
      className="max-w-3xl"
      items={[
        {
          id: "1",
          agent: "Nib",
          title: "Welcome text for the choir",
          kind: "Web page",
          flags: ["The start date is a guess"],
          body: <p>We sing on Wednesdays, and nobody asks you to audition. Bring water, a pencil and somebody who says they cannot sing.</p>,
        },
        {
          id: "2",
          agent: "Tally",
          title: "Hall rental comparison",
          kind: "Table",
          body: (
            <ul className="divide-y divide-border/70">
              {[
                ["Old fire station", "$140"],
                ["School gym", "$95"],
                ["Rowing club", "$110"],
              ].map(([name, price]) => (
                <li key={name} className="flex justify-between py-2">
                  <span>{name}</span>
                  <span className="tabular-nums">{price}</span>
                </li>
              ))}
            </ul>
          ),
        },
        {
          id: "3",
          agent: "Baton",
          title: "Reply to the piano tuner",
          kind: "Message",
          body: <p>Thursday at five works well. The side door will be open.</p>,
        },
        {
          id: "4",
          agent: "Cole",
          title: "Three poster ideas",
          kind: "Images",
          body: (
            <div className="grid grid-cols-3 gap-2">
              {["from-rose-400 to-amber-300", "from-sky-500 to-indigo-600", "from-emerald-400 to-teal-700"].map((color) => (
                <span key={color} className={`aspect-3/4 rounded-xl bg-linear-to-br ${color}`} />
              ))}
            </div>
          ),
        },
      ]}
    />
  )
}
