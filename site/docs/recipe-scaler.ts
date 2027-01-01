import type { Doc } from "../doc-types"

export default {
  usage: `import { RecipeScaler } from "@/components/swank/recipe-scaler"

<RecipeScaler title={title} serves={serves} ingredients={ingredients} />`,
  api: [
    {
      component: "RecipeScaler",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "serves", type: "number", description: "How many people the written amounts are for." },
        { name: "ingredients", type: "RecipeIngredient[]", description: "Required." },
        {
          name: "steps",
          type: "string[]",
          description: 'What to do, in order. Write an ingredient\'s id in braces, such as "Melt {butter}", to show its amount.',
        },
        { name: "max", type: "number", default: "24", description: "The most people it can be made for." },
      ],
    },
  ],
} satisfies Doc
