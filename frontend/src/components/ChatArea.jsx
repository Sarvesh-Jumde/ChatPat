import ChatMessage from './ChatMessage'
import TypingIndicator from './TypingIndicator'
import WelcomeHero from './WelcomeHero'

function ChatArea({ messages, isLoading, endRef, onSuggestion }) {
  const isEmpty = messages.length === 0 && !isLoading

  return (
    <section className="flex-1 overflow-y-auto" aria-label="Chat messages" aria-live="polite">
      <div className="mx-auto max-w-3xl px-5 py-8">
        {isEmpty ? (
          <WelcomeHero onSuggestion={onSuggestion} />
        ) : (
          <div className="space-y-5">
            {messages.map((message) => <ChatMessage key={message.id} message={message} />)}
            {isLoading && <TypingIndicator />}
            <div ref={endRef} />
          </div>
        )}
      </div>
    </section>
  )
}

export default ChatArea
