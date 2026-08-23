import { useRef, useState } from 'react'
import { site } from '../data/content'

interface LockScreenProps {
  onUnlock: () => void
}

const LENGTH = 4

export default function LockScreen({ onUnlock }: LockScreenProps) {
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(''))
  const [wrong, setWrong] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  const validateCode = (code: string) => {
    if (code.length < LENGTH) return
    if (code === (site.passcode || '1027')) {
      setLeaving(true)
      setTimeout(onUnlock, 600)
    } else {
      setWrong(true)
      setDigits(Array(LENGTH).fill(''))
      inputs.current[0]?.focus()
    }
  }

  const setDigit = (i: number, value: string) => {
    const char = value.slice(-1)
    setWrong(false)
    const next = [...digits]
    next[i] = char
    setDigits(next)

    if (char && i < LENGTH - 1) {
      inputs.current[i + 1]?.focus()
    }

    const fullCode = next.join('')
    if (fullCode.length === LENGTH) {
      validateCode(fullCode)
    }
  }

  const handleKey = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      inputs.current[i - 1]?.focus()
    } else if (e.key === 'Enter') {
      validateCode(digits.join(''))
    }
  }

  const submit = () => {
    validateCode(digits.join(''))
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-cream px-6 transition-opacity duration-[600ms] ease-out ${
        leaving ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Soft ambient shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -left-24 top-10 size-80 rounded-full bg-rose-tint blur-3xl" />
        <div className="animate-float-slower absolute -right-20 bottom-0 size-96 rounded-full bg-rose-soft/40 blur-3xl" />
      </div>

      <div
        className={`relative w-full max-w-md rounded-3xl border border-rose-soft/60 bg-cream-deep/70 px-8 py-12 text-center shadow-[0_30px_80px_-40px_rgba(43,37,33,0.4)] backdrop-blur-sm ${
          wrong ? 'animate-shake' : ''
        }`}
      >
        <p className="mb-3 font-sans text-xs uppercase tracking-[0.35em] text-muted">Private</p>
        <h1 className="font-display text-4xl font-medium italic text-charcoal">{site.name}</h1>
        <p className="mx-auto mt-4 max-w-xs font-sans text-sm leading-relaxed text-ink">
          {site.lockLine}
        </p>

        {/* Passcode Inputs */}
        <div className="mt-8 flex justify-center gap-3">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                inputs.current[i] = el
              }}
              value={d}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => handleKey(i, e)}
              maxLength={1}
              inputMode="numeric"
              pattern="[0-9]*"
              aria-label={`Passcode digit ${i + 1}`}
              className={`size-14 rounded-2xl border-2 bg-cream text-center font-display text-2xl text-charcoal outline-none transition-all duration-300 focus:border-rose focus:shadow-[0_0_0_4px_rgba(191,127,122,0.15)] ${
                wrong ? 'border-rose-deep/80 text-rose-deep' : 'border-rose-soft/70'
              }`}
            />
          ))}
        </div>

        {/* Clue Box */}
        <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-rose-soft/80 bg-rose-tint/50 px-4 py-1.5 font-sans text-xs text-rose-deep">
          <span>💡</span>
          <span>
            Clue: <strong className="font-semibold text-charcoal">"{site.clue}"</strong>
          </span>
        </div>

        {wrong && (
          <p className="mt-3 font-sans text-sm text-rose-deep">That's not quite it — try again.</p>
        )}

        <button
          onClick={submit}
          className="mt-7 w-full rounded-full bg-charcoal py-3.5 font-sans text-sm font-medium uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:bg-rose-deep cursor-pointer"
        >
          Enter
        </button>

        <p className="mt-6 font-sans text-xs tracking-wide text-muted">{site.lockSubtext}</p>
      </div>
    </div>
  )
}
