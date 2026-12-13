function TypingIndicator() {
  return (
    <div className="flex animate-fade-up items-center gap-3 text-sm text-moss" role="status">
      <span className="flex gap-1" aria-hidden="true">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="size-1.5 animate-dot-pulse rounded-full bg-forest" style={{ animationDelay: `${dot * 0.15}s` }} />
        ))}
      </span>
      Thinking about what you could cook…
    </div>
  )
}

export default TypingIndicator
