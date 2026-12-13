import { Check } from 'lucide-react'
import { useState } from 'react'
import RecipeFlow from './RecipeFlow'

function RecipeCard({ recipe }) {
  const [checked, setChecked] = useState(() => new Set())
  const [copied, setCopied] = useState(false)
  const ingredients = recipe.ingredients ?? []
  const steps = recipe.steps ?? []
  const [tab, setTab] = useState('ingredients')
  const progress = ingredients.length ? (checked.size / ingredients.length) * 100 : 0

  const meta = [
    recipe.prep_time_minutes != null ? `${recipe.prep_time_minutes} minutes` : null,
    ingredients.length ? `${ingredients.length} ingredients` : null,
  ].filter(Boolean).join(' · ')

  function toggle(index) {
    setChecked((current) => {
      const next = new Set(current)
      next.has(index) ? next.delete(index) : next.add(index)
      return next
    })
  }

  async function copyRecipe() {
    const text = [
      recipe.recipe_name, meta, '',
      'Ingredients', ...ingredients.map((item) => `- ${item}`),
      ...(steps.length ? ['', 'Steps', ...steps.map((step, i) => `${i + 1}. ${step.title}: ${step.instruction}`)] : []),
    ].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold leading-snug tracking-[-0.02em] sm:text-2xl">{recipe.recipe_name}</h2>
          {meta && <p className="mt-1.5 text-sm text-moss">{meta}</p>}
        </div>
        <button
          type="button"
          onClick={copyRecipe}
          className="min-h-11 shrink-0 rounded-[10px] px-3 text-sm font-medium text-forest transition-colors hover:bg-sage focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      {steps.length > 0 && (
        <div className="mt-5 inline-flex rounded-[12px] bg-paper p-1" role="tablist" aria-label="Recipe sections">
          {[
            ['ingredients', `Ingredients (${ingredients.length})`],
            ['steps', `Steps (${steps.length})`],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`min-h-10 rounded-[9px] px-4 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40 ${tab === id ? 'bg-white text-ink shadow-sm' : 'text-moss hover:text-ink'}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {(tab === 'ingredients' || steps.length === 0) && ingredients.length > 0 && (
        <div className="mt-5" role="tabpanel">
        <div>
          <div className="flex items-center justify-between text-[13px] font-medium text-moss">
            <span>Ingredients</span>
            <span>{checked.size} of {ingredients.length}</span>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded bg-sage">
            <div className="h-full rounded bg-forest transition-[width] duration-300 ease-out" style={{ width: `${progress}%` }} />
          </div>
          <ul className="-mx-2 mt-2.5">
            {ingredients.map((item, index) => {
              const isChecked = checked.has(index)
              return (
                <li key={`${item}-${index}`}>
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-pressed={isChecked}
                    className="flex min-h-11 w-full items-center gap-3 rounded-lg px-2 text-left text-[15px] transition-colors hover:bg-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
                  >
                    <span className={`grid size-[18px] shrink-0 place-items-center rounded-[5px] transition-colors ${isChecked ? 'bg-forest text-white' : 'border-[1.5px] border-[#A9B5A6]'}`}>
                      {isChecked && <Check size={12} strokeWidth={3} aria-hidden="true" />}
                    </span>
                    <span className={isChecked ? 'text-moss line-through' : ''}>{item}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
          {steps.length > 0 && (
            <button
              type="button"
              onClick={() => setTab('steps')}
              className="mt-4 min-h-11 w-full rounded-[10px] bg-forest px-4 text-[15px] font-medium text-white transition-colors hover:bg-forest-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40 focus-visible:ring-offset-2"
            >
              Start cooking
            </button>
          )}
        </div>
      )}

      {tab === 'steps' && steps.length > 0 && (
        <div className="mt-5 animate-fade-up" role="tabpanel">
          <RecipeFlow steps={steps} />
        </div>
      )}

      {recipe.chef_comment && (
        <div className="mt-4 rounded-xl bg-sage p-4">
          <p className="text-[13px] font-semibold text-forest">Chef's note</p>
          <p className="mt-1.5 text-[15px] leading-relaxed">{recipe.chef_comment}</p>
        </div>
      )}
    </div>
  )
}

export default RecipeCard
