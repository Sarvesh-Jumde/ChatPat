import { LogoMark } from './Logo'

const suggestions = [
  'Eggs, spinach, tomato',
  'Pasta, garlic, chili',
  'Chicken, lemon, rice',
  'Potatoes, onion, cheese',
]

function WelcomeHero({ onSuggestion }) {
  return (
    <section className="animate-fade-up pt-8 sm:pt-14">
      <LogoMark size={44} />
      <h1 className="mt-7 text-4xl font-semibold leading-tight tracking-[-0.03em] sm:text-[44px]">
        What's in your kitchen today?
      </h1>
      <p className="mt-3.5 max-w-xl text-[17px] leading-relaxed text-moss">
        List a few ingredients. I'll suggest something good to cook, and tell you honestly if it's a bad idea.
      </p>
      <p className="mb-3 mt-10 text-[13px] font-medium text-moss">Try one of these</p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => onSuggestion(label)}
            className="min-h-11 rounded-[10px] border border-line bg-[#FAFAF6] px-4 text-[15px] transition-colors hover:border-forest hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  )
}

export default WelcomeHero
