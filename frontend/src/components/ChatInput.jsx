import { SendHorizontal } from 'lucide-react'

function ChatInput({ ingredients, isLoading, onIngredientsChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="border-t border-orange/20 bg-[#fffaf5] p-3 sm:p-4"><label htmlFor="ingredients" className="sr-only">Your ingredients</label><div className="flex gap-2">
      <input id="ingredients" value={ingredients} onChange={(event) => onIngredientsChange(event.target.value)} disabled={isLoading} placeholder="e.g. eggs, tomatoes, and spinach" className="min-w-0 flex-1 rounded-xl border border-orange/35 bg-white px-4 py-3 text-chocolate outline-none placeholder:text-chocolate/45 focus:border-orange focus:ring-2 focus:ring-orange/20 disabled:cursor-not-allowed disabled:bg-cream" />
      <button type="submit" disabled={!ingredients.trim() || isLoading} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-spicy px-4 py-3 font-bold text-white shadow-sm transition hover:bg-[#ae0202] focus:outline-none focus:ring-2 focus:ring-spicy/40 disabled:cursor-not-allowed disabled:opacity-50 sm:px-5"><span className="hidden sm:inline">Cook</span><SendHorizontal size={19} aria-hidden="true" /></button>
    </div></form>
  )
}

export default ChatInput
