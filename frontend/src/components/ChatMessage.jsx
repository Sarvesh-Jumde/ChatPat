import RecipeCard from './RecipeCard'

function ChatMessage({ message }) {
  if (message.role === 'user') {
    return (
      <article className="flex animate-fade-up justify-end">
        <div className="max-w-[78%] rounded-[14px] rounded-br-[4px] bg-forest px-4 py-3 text-[15px] leading-normal text-white">
          {message.content}
        </div>
      </article>
    )
  }

  if (message.recipe) {
    return <article className="animate-fade-up"><RecipeCard recipe={message.recipe} /></article>
  }

  return (
    <article className="animate-fade-up">
      <div className={`max-w-[85%] rounded-[14px] border px-4 py-3 text-[15px] leading-relaxed ${message.isError ? 'border-[#E5C4BC] bg-[#FBF1EE] text-[#8A2B17]' : 'border-line bg-white'}`}>
        {message.content}
      </div>
    </article>
  )
}

export default ChatMessage
