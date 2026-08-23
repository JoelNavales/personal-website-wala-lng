import { useEffect, useState } from 'react'
import { availability } from '../data/content'

type Status = 'pending' | 'confirmed' | 'rescheduled'

interface DateAvailabilityProps {
  selectedDate: string | null
  onSelectDate: (date: string | null) => void
}

export default function DateAvailability({ selectedDate, onSelectDate }: DateAvailabilityProps) {
  const [status, setStatus] = useState<Status>(() => {
    if (!selectedDate) return 'pending'
    return selectedDate === availability.tentativeDate ? 'confirmed' : 'rescheduled'
  })
  const [picking, setPicking] = useState(false)
  const [customDate, setCustomDate] = useState('')
  const [showCustomInput, setShowCustomInput] = useState(false)

  useEffect(() => {
    if (!picking) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPicking(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [picking])

  const handleConfirm = () => {
    setStatus('confirmed')
    onSelectDate(availability.tentativeDate)
  }

  const handleSelectAlternative = (alt: string) => {
    setStatus('rescheduled')
    onSelectDate(alt)
    setPicking(false)
    setShowCustomInput(false)
  }

  const handleCustomDateSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!customDate.trim()) return
    setStatus('rescheduled')
    onSelectDate(customDate.trim())
    setPicking(false)
    setShowCustomInput(false)
  }

  const displayDate = selectedDate || availability.tentativeDate

  return (
    <div className="mx-auto mt-12 max-w-md">
      <div className="relative overflow-hidden rounded-3xl border border-rose-soft/60 bg-cream-deep px-8 py-8 text-center shadow-[0_24px_60px_-44px_rgba(43,37,33,0.5)]">
        <span className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-rose-tint opacity-70 blur-2xl" />

        <p className="relative font-sans text-[0.7rem] uppercase tracking-[0.3em] text-rose-deep">
          {status === 'confirmed'
            ? availability.confirmedTitle
            : status === 'rescheduled'
              ? availability.chosenTitle
              : availability.label}
        </p>

        <p className="relative mt-3 font-display text-3xl font-medium italic text-charcoal sm:text-4xl">
          {displayDate}
        </p>

        {status === 'pending' && (
          <>
            <p className="relative mt-4 font-sans text-sm text-muted">{availability.prompt}</p>
            <div className="relative mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleConfirm}
                className="rounded-full bg-charcoal px-7 py-3 font-sans text-sm font-medium uppercase tracking-[0.15em] text-cream transition-all duration-300 hover:bg-rose-deep cursor-pointer"
              >
                {availability.yesLabel}
              </button>
              <button
                type="button"
                onClick={() => setPicking(true)}
                className="rounded-full border border-rose-soft px-7 py-3 font-sans text-sm font-medium uppercase tracking-[0.15em] text-rose-deep transition-all duration-300 hover:border-rose hover:bg-rose-tint/50 cursor-pointer"
              >
                {availability.noLabel}
              </button>
            </div>
          </>
        )}

        {status === 'confirmed' && (
          <div className="relative mx-auto mt-4 max-w-xs space-y-3">
            <p className="font-sans text-sm leading-relaxed text-ink">
              {availability.confirmedNote}
            </p>
            <button
              type="button"
              onClick={() => setPicking(true)}
              className="font-sans text-xs underline underline-offset-4 text-muted hover:text-rose-deep transition-colors cursor-pointer"
            >
              Change to another date
            </button>
          </div>
        )}

        {status === 'rescheduled' && (
          <div className="relative mx-auto mt-4 max-w-xs space-y-3">
            <p className="font-sans text-sm leading-relaxed text-ink">
              {availability.chosenNote} {selectedDate}.
            </p>
            <button
              type="button"
              onClick={() => setPicking(true)}
              className="font-sans text-xs underline underline-offset-4 text-muted hover:text-rose-deep transition-colors cursor-pointer"
            >
              Change to another date
            </button>
          </div>
        )}
      </div>

      {/* Pick-a-day popover */}
      {picking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label="Close"
            onClick={() => setPicking(false)}
            className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm"
            style={{ animation: 'fade-in 300ms ease-out' }}
          />
          <div
            className="relative w-full max-w-sm rounded-3xl border border-rose-soft/60 bg-cream px-8 py-10 text-center shadow-[0_40px_100px_-40px_rgba(43,37,33,0.6)]"
            style={{ animation: 'pop-in 400ms cubic-bezier(0.16,1,0.3,1)' }}
          >
            <button
              type="button"
              onClick={() => setPicking(false)}
              aria-label="Close"
              className="absolute right-5 top-5 text-muted transition-colors duration-300 hover:text-rose-deep cursor-pointer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
            <p className="font-display text-2xl font-medium italic text-charcoal">
              {availability.pickPrompt}
            </p>
            <div className="mt-6 space-y-3">
              {availability.alternatives.map((alt) => (
                <button
                  type="button"
                  key={alt}
                  onClick={() => handleSelectAlternative(alt)}
                  className="group flex w-full items-center justify-between rounded-2xl border border-rose-soft/70 bg-cream-deep px-5 py-4 text-left font-sans text-base text-charcoal transition-all duration-300 hover:border-rose hover:bg-rose-tint/40 cursor-pointer"
                >
                  {alt}
                  <span className="text-rose-soft transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-rose-deep">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
              ))}

              {!showCustomInput ? (
                <button
                  type="button"
                  onClick={() => setShowCustomInput(true)}
                  className="w-full py-2 font-sans text-xs text-muted hover:text-rose-deep transition-colors cursor-pointer"
                >
                  + Enter another specific date
                </button>
              ) : (
                <form onSubmit={handleCustomDateSubmit} className="mt-4 pt-3 border-t border-rose-soft/40">
                  <input
                    type="text"
                    placeholder="e.g., September 18, 2026"
                    value={customDate}
                    onChange={(e) => setCustomDate(e.target.value)}
                    className="w-full rounded-xl border border-rose-soft bg-cream-deep px-4 py-2.5 font-sans text-sm text-charcoal outline-none focus:border-rose focus:ring-1 focus:ring-rose"
                    autoFocus
                  />
                  <div className="mt-2 flex gap-2">
                    <button
                      type="submit"
                      disabled={!customDate.trim()}
                      className="flex-1 rounded-xl bg-charcoal py-2 font-sans text-xs font-medium uppercase tracking-wider text-cream transition-all hover:bg-rose-deep disabled:opacity-50 cursor-pointer"
                    >
                      Set Date
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCustomInput(false)}
                      className="rounded-xl border border-rose-soft px-3 py-2 font-sans text-xs text-muted hover:bg-rose-tint/30 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
