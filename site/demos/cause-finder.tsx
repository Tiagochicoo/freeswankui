import { CauseFinder } from "@/components/swank/cause-finder"

export default function Demo() {
  return (
    <CauseFinder
      className="w-full max-w-md"
      symptom="The greenhouse got too hot on Sunday"
      causes={[
        { id: "1", text: "The sensor was wrong", state: "ruled-out", proof: "Two other sensors showed 38 degrees as well." },
        {
          id: "2",
          text: "The vents stayed shut",
          state: "likely",
          causes: [
            { id: "3", text: "The motor is broken", state: "ruled-out", proof: "It opened by hand on Monday." },
            {
              id: "4",
              text: "The command never arrived",
              state: "likely",
              causes: [
                {
                  id: "5",
                  text: "The clock jumped back an hour",
                  state: "found",
                  proof: "Daylight saving ended that night. The rule ran at the wrong time.",
                },
              ],
            },
          ],
        },
        { id: "6", text: "The shade cloth was left open", state: "checking" },
      ]}
    />
  )
}
