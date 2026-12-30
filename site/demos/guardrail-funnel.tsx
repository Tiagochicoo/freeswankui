import { GuardrailFunnel } from "@/components/swank/guardrail-funnel"

export default function Demo() {
  return (
    <GuardrailFunnel
      className="w-full max-w-sm"
      total={8640}
      stages={[
        {
          id: "1",
          label: "Length and format",
          blocked: 412,
          reasons: [
            { label: "Too long", count: 380 },
            { label: "Broken file", count: 32 },
          ],
        },
        {
          id: "2",
          label: "Personal details",
          blocked: 1130,
          reasons: [
            { label: "Card number", count: 706 },
            { label: "Home address", count: 341 },
            { label: "Health record", count: 83 },
          ],
        },
        {
          id: "3",
          label: "Hidden instructions",
          blocked: 264,
          reasons: [
            { label: "In a web page", count: 201 },
            { label: "In a file name", count: 63 },
          ],
        },
        { id: "4", label: "Answer review", blocked: 95, reasons: [{ label: "No source found", count: 95 }] },
      ]}
    />
  )
}
