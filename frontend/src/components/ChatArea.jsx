import { LoaderCircle } from 'lucide-react'
import ChatMessage from './ChatMessage'

function ChatArea({ messages, isLoading, endRef }) {
  return (
    <section className="flex-1 overflow-y-auto px-4 py-5 sm:px-6" aria-label="Chat messages"><div className="space-y-4">
      {messages.map((message) => <ChatMessage key={message.id} message={message} />)}
      {isLoading && <div className="flex justify-start"><div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-orange bg-white px-4 py-3 text-sm text-chocolate"><LoaderCircle className="animate-spin text-orange" size={18} aria-hidden="true" />ChatPat is tasting ideas...</div></div>}
      <div ref={endRef} />
    </div></section>
  )
}

export default ChatArea
