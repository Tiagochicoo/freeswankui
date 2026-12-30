import { ChartColumn, FileText, Gavel, ListChecks, Scale } from "lucide-react"

import { useSteps } from "@/components/swank/elapsed-time"
import { VerdictPipeline } from "@/components/swank/verdict-pipeline"

export default function Demo() {
  const [tick] = useSteps(100000, 1900)
  const at = tick % 6
  return (
    <VerdictPipeline
      className="max-w-3xl"
      stages={[
        {
          id: "1",
          title: "Read",
          icon: <FileText />,
          received: "A 14 page grant application",
          decided: "All sections are there",
          passed: "Budget, plan and two references",
        },
        {
          id: "2",
          title: "Check rules",
          icon: <ListChecks />,
          received: "Budget and plan",
          decided: "Two of two limits are met",
          passed: "Allowed to continue",
          sure: 0.99,
        },
        {
          id: "3",
          title: "Score",
          icon: <ChartColumn />,
          received: "The plan and 12 criteria",
          decided: "Strong idea, thin timeline",
          passed: "82 of 100 points",
          sure: 0.86,
        },
        {
          id: "4",
          title: "Compare",
          icon: <Scale />,
          received: "82 points and 40 others",
          decided: "Among the best six",
          passed: "Suggested for funding",
          sure: 0.78,
        },
        {
          id: "5",
          title: "Verdict",
          icon: <Gavel />,
          received: "The suggestion",
          decided: "Fund it, ask for a new timeline",
          passed: "A letter to the applicant",
          sure: 0.81,
        },
      ].map((stage, i) => ({ ...stage, state: i < at ? "done" : i === at ? "running" : "waiting" }))}
    />
  )
}
