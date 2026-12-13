import Logo from './Logo'

function ChatHeader({ canReset, onReset }) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-4">
        <Logo />
        {canReset && (
          <button
            type="button"
            onClick={onReset}
            className="min-h-11 rounded-[10px] border border-line px-4 text-sm font-medium transition-colors hover:bg-sage focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
          >
            New chat
          </button>
        )}
      </div>
    </header>
  )
}

export default ChatHeader
