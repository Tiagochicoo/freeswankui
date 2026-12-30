

import { CodeBlock } from "@/components/swank/code-block"

const code = `import { generate } from "./model"

// Answer a ticket, or pass it to a person
export async function answer(ticket: Ticket) {
  const reply = await generate(ticket.text)
  if (reply.confidence < 0.8) return handOff(ticket)
  return send(ticket.id, reply.text)
}`
export default function Demo() {
  return <CodeBlock title="answer.ts" code={code} highlight={[6]} />
}
