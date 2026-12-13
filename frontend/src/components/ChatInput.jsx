function ChatInput({ inputRef, ingredients, isLoading, onIngredientsChange, onSubmit }) {
  const canSend = ingredients.trim() && !isLoading

  return (
    <form onSubmit={onSubmit} className="bg-paper px-5 pb-5 pt-3">
      <div className="mx-auto max-w-3xl">
        <label htmlFor="ingredients" className="sr-only">Your ingredients</label>
        <div className="flex items-center gap-2 rounded-[14px] border border-[#C9D2C4] bg-white p-1.5 pl-4 transition-colors focus-within:border-forest">
          <input
            id="ingredients"
            ref={inputRef}
            maxLength={500}
            autoComplete="off"
            value={ingredients}
            onChange={(event) => onIngredientsChange(event.target.value)}
            disabled={isLoading}
            placeholder="eggs, tomatoes, spinach…"
            className="min-w-0 flex-1 bg-transparent py-2.5 text-base outline-none placeholder:text-moss/70 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={!canSend}
            className="min-h-11 shrink-0 rounded-[10px] bg-forest px-5 text-[15px] font-medium text-white transition-colors hover:bg-forest-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Cook
          </button>
        </div>
        <p className="mt-2.5 text-center text-xs text-moss">ChatPat can get things wrong. Check for allergens before cooking.</p>
      </div>
    </form>
  )
}

export default ChatInput
