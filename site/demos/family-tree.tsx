import * as React from "react"

import { type FamilyBranch, FamilyTree } from "@/components/swank/family-tree"

const family: FamilyBranch = {
  person: { id: "edith", name: "Edith Lowe", born: 1931, died: 2014 },
  partner: { id: "walter", name: "Walter Lowe", born: 1928, died: 2009 },
  children: [
    {
      person: { id: "nora", name: "Nora Finley", born: 1955 },
      partner: { id: "paul", name: "Paul Finley", born: 1953 },
      children: [{ person: { id: "emil", name: "Emil Finley", born: 1984 } }, { person: { id: "greta", name: "Greta Finley", born: 1988 } }],
    },
    {
      person: { id: "hugo", name: "Hugo Lowe", born: 1959 },
      partner: { id: "ines", name: "Marta Lowe", born: 1962 },
      children: [{ person: { id: "silas", name: "Silas Lowe", born: 1990 } }],
    },
  ],
}

export default function Demo() {
  const [person, setPerson] = React.useState<string | undefined>("nora")
  return <FamilyTree root={family} value={person} onValueChange={setPerson} label="The Lowe family" />
}
