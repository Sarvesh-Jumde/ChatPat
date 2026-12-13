import { useEffect, useRef, useState } from 'react'
import ChatArea from './components/ChatArea'
import ChatHeader from './components/ChatHeader'
import ChatInput from './components/ChatInput'
import { requestRecipe } from './services/recipeApi'

function App() {
  const [messages, setMessages] = useState([])
  const [ingredients, setIngredients] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const endRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isLoading])

  async function sendIngredients(rawValue) {
    const value = rawValue.trim()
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
      inputRef.current?.focus()
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    sendIngredients(ingredients)
  }

  function handleReset() {
    setMessages([])
    setIngredients('')
    inputRef.current?.focus()
  }

  return (
    <main className="flex h-dvh flex-col bg-paper">
      <ChatHeader canReset={messages.length > 0 && !isLoading} onReset={handleReset} />
      <ChatArea
        messages={messages}
        isLoading={isLoading}
        endRef={endRef}
        onSuggestion={sendIngredients}
      />
      <ChatInput
        inputRef={inputRef}
        ingredients={ingredients}
        isLoading={isLoading}
        onIngredientsChange={setIngredients}
        onSubmit={handleSubmit}
      />
    </main>
  )
}

export default App
