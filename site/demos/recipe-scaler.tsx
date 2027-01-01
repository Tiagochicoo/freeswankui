import { type RecipeIngredient, RecipeScaler } from "@/components/swank/recipe-scaler"

const ingredients: RecipeIngredient[] = [
  { id: "squash", name: "Squash", amount: 900, unit: "g", note: "in cubes" },
  { id: "onion", name: "Onions", amount: 2, note: "sliced" },
  { id: "stock", name: "Vegetable stock", amount: 750, unit: "ml" },
  { id: "cream", name: "Cream", amount: 100, unit: "ml" },
  { id: "oil", name: "Olive oil", amount: 2, unit: "tbsp" },
  { id: "cumin", name: "Cumin", amount: 1.5, unit: "tsp" },
  { id: "salt", name: "Salt" },
]

export default function Demo() {
  return (
    <RecipeScaler
      className="max-w-sm"
      title="Roasted squash soup"
      serves={4}
      ingredients={ingredients}
      steps={["Toss the squash with {oil} and {cumin}, then roast until soft.", "Simmer it in {stock}, stir in {cream} and blend."]}
    />
  )
}
