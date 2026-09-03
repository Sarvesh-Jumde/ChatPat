import { ChefHat, Sparkles } from 'lucide-react'

function ChatHeader() {
  return (
    <header className="flex items-center gap-3 bg-gradient-to-r from-orange to-cheese px-5 py-4 text-chocolate">
      <span className="grid size-11 place-items-center rounded-full bg-white/30 shadow-sm"><ChefHat aria-hidden="true" size={25} /></span>
      <div><h1 className="text-xl font-extrabold tracking-tight">ChatPat</h1><p className="text-sm font-medium text-chocolate/80">Your delightfully helpful AI chef</p></div>
      <Sparkles className="ml-auto" aria-hidden="true" size={22} />
    </header>
  )
}

export default ChatHeader
