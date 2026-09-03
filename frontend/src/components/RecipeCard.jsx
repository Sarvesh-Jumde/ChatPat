function RecipeCard({ recipe }) {
  return (
    <div className="rounded-xl border border-orange/25 bg-cream/70 p-3 text-sm">
      <p className="font-bold text-chocolate">{recipe.recipe_name}</p>
      {recipe.prep_time_minutes != null && <p className="mt-1 text-chocolate/75">Ready in about {recipe.prep_time_minutes} minutes</p>}
      {recipe.ingredients?.length > 0 && <p className="mt-2 text-chocolate/80"><span className="font-semibold">You'll need:</span> {recipe.ingredients.join(', ')}</p>}
      {recipe.chef_comment && <p className="mt-2 italic text-chocolate/80">&quot;{recipe.chef_comment}&quot;</p>}
    </div>
  )
}

export default RecipeCard
