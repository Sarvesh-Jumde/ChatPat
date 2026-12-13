import { Check, Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'

const stageLabels = { prep: 'Prep', cook: 'Cook', rest: 'Rest', serve: 'Serve' }

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

function StepTimer({ minutes }) {
  const total = Math.max(1, minutes) * 60
  const [remaining, setRemaining] = useState(total)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return undefined
    const id = setInterval(() => {
      setRemaining((current) => {
        if (current <= 1) {
          setRunning(false)
          return 0
        }
        return current - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [running])

  const finished = remaining === 0

  return (
    <div className="flex items-center gap-1 rounded-[10px] border border-line bg-white pl-3">
      <span className={`min-w-[3.25rem] text-sm font-medium tabular-nums ${finished ? 'text-forest' : ''}`} aria-live="polite">
        {finished ? "Time's up" : formatTime(remaining)}
      </span>
      {!finished && (
        <button
          type="button"
          onClick={() => setRunning((value) => !value)}
          className="grid size-10 place-items-center rounded-[9px] text-forest transition-colors hover:bg-sage focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
          aria-label={running ? 'Pause timer' : 'Start timer'}
        >
          {running ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      )}
      <button
        type="button"
        onClick={() => { setRunning(false); setRemaining(total) }}
        className="grid size-10 place-items-center rounded-[9px] text-moss transition-colors hover:bg-sage focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
        aria-label="Reset timer"
      >
        <RotateCcw size={15} aria-hidden="true" />
      </button>
    </div>
  )
}

function RecipeFlow({ steps }) {
  const [active, setActive] = useState(0)
  const [done, setDone] = useState(() => new Set())
  const finished = done.size === steps.length
  const totalMinutes = steps.reduce((sum, step) => sum + (Number(step.minutes) || 0), 0)

  function completeStep(index) {
    const nextDone = new Set(done).add(index)
    setDone(nextDone)
    // Go to the next unfinished step, or back to one that was skipped.
    const after = steps.findIndex((_, i) => i > index && !nextDone.has(i))
    const before = steps.findIndex((_, i) => !nextDone.has(i))
    setActive(after !== -1 ? after : before)
  }

  function reopenStep(index) {
    setDone((current) => {
      const next = new Set(current)
      next.delete(index)
      return next
    })
    setActive(index)
  }

  function restart() {
    setDone(new Set())
    setActive(0)
  }

  return (
    <div>
      <div className="flex items-center justify-between text-[13px] font-medium text-moss">
        <span>{done.size} of {steps.length} steps done</span>
        <span>About {totalMinutes} min</span>
      </div>

      <ol className="mt-4">
        {steps.map((step, index) => {
          const isDone = done.has(index)
          const isActive = index === active
          const isLast = index === steps.length - 1
          return (
            <li key={`${step.title}-${index}`} className="relative flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold transition-colors duration-300 ${
                    isDone
                      ? 'bg-forest text-white'
                      : isActive
                        ? 'bg-white text-forest ring-2 ring-forest'
                        : 'bg-paper text-moss ring-1 ring-line'
                  }`}
                  aria-hidden="true"
                >
                  {isDone ? <Check size={15} strokeWidth={3} /> : index + 1}
                </span>
                {!isLast && (
                  <span className={`w-0.5 flex-1 transition-colors duration-500 ${isDone ? 'bg-forest' : 'bg-line'}`} aria-hidden="true" />
                )}
              </div>

              <div className={`min-w-0 flex-1 ${isLast ? 'pb-1' : 'pb-5'}`}>
                <button
                  type="button"
                  onClick={() => setActive(isActive ? -1 : index)}
                  aria-expanded={isActive}
                  className="-mx-2 -mt-1 flex w-[calc(100%+1rem)] min-h-10 items-center justify-between gap-3 rounded-lg px-2 py-1 text-left transition-colors hover:bg-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
                >
                  <span className={`text-[15px] font-medium ${isDone && !isActive ? 'text-moss line-through' : ''}`}>
                    <span className="sr-only">Step {index + 1}: </span>{step.title}
                  </span>
                  <span className="shrink-0 text-[13px] text-moss">
                    {stageLabels[step.stage] ?? 'Step'} · {step.minutes} min
                  </span>
                </button>

                {isActive && (
                  <div className="mt-2 animate-fade-up rounded-xl bg-paper p-4">
                    <p className="text-[15px] leading-relaxed">{step.instruction}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {step.minutes > 0 && <StepTimer key={index} minutes={step.minutes} />}
                      <div className="ml-auto flex gap-2">
                        {isDone ? (
                          <button
                            type="button"
                            onClick={() => reopenStep(index)}
                            className="min-h-11 rounded-[10px] border border-line bg-white px-4 text-sm font-medium transition-colors hover:bg-sage focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
                          >
                            Mark as not done
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => completeStep(index)}
                            className="min-h-11 rounded-[10px] bg-forest px-4 text-sm font-medium text-white transition-colors hover:bg-forest-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40 focus-visible:ring-offset-2"
                          >
                            {isLast ? 'Finish' : 'Done, next step'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      {finished && (
        <div className="mt-4 flex animate-fade-up flex-wrap items-center justify-between gap-3 rounded-xl border border-forest/30 bg-sage px-4 py-3">
          <p className="text-[15px] font-medium text-forest">All steps done. Time to eat.</p>
          <button
            type="button"
            onClick={restart}
            className="min-h-11 rounded-[10px] px-3 text-sm font-medium text-forest transition-colors hover:bg-white/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
          >
            Cook it again
          </button>
        </div>
      )}
    </div>
  )
}

export default RecipeFlow
