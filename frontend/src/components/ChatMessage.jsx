import RecipeCard from './RecipeCard'

function ChatMessage({ message }) {
  const isUser = message.role === 'user'
  return (
    <article className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${isUser ? 'rounded-br-md bg-cheese/45 text-chocolate' : 'rounded-bl-md border border-orange bg-white text-chocolate'}`}>
        {message.recipe ? <RecipeCard recipe={message.recipe} /> : <p className={message.isError ? 'text-spicy' : ''}>{message.content}</p>}
      </div>
    </article>
  )
}

export default ChatMessage
