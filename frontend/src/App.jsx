import { useEffect, useRef, useState } from 'react'
import ChatArea from './components/ChatArea'
import ChatHeader from './components/ChatHeader'
import ChatInput from './components/ChatInput'
import { requestRecipe } from './services/recipeApi'

const welcomeMessage = {
  id: 'welcome',
  role: 'agent',
  content: "Hello, I'm ChatPat! Tell me what ingredients are lurking in your kitchen and I'll turn them into something delicious.",
}

function App() {
  const [messages, setMessages] = useState([welcomeMessage])
  const [ingredients, setIngredients] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  async function handleSubmit(event) {
    event.preventDefault()
    const value = ingredients.trim()
    if (!value || isLoading) return

    setMessages((current) => [...current, { id: crypto.randomUUID(), role: 'user', content: value }])
    setIngredients('')
    setIsLoading(true)

    try {
      const recipe = await requestRecipe(value)
      setMessages((current) => [...current, { id: crypto.randomUUID(), role: 'agent', recipe }])
    } catch (error) {
      setMessages((current) => [...current, {
        id: crypto.randomUUID(),
        role: 'agent',
        content: error.message || 'Something went wrong while I was cooking up an answer.',
        isError: true,
      }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-dvh bg-cream px-3 py-4 sm:px-6 sm:py-8">
      <div className="mx-auto flex h-[calc(100dvh-2rem)] max-w-3xl flex-col overflow-hidden rounded-3xl border border-orange/20 bg-[#fffaf5] shadow-xl shadow-orange/10 sm:h-[calc(100dvh-4rem)]">
        <ChatHeader />
        <ChatArea messages={messages} isLoading={isLoading} endRef={endRef} />
        <ChatInput ingredients={ingredients} isLoading={isLoading} onIngredientsChange={setIngredients} onSubmit={handleSubmit} />
      </div>
    </main>
  )
}

export default App
