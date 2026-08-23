import type { Reason } from '../data/content'

interface ReasonCardProps {
  reason: Reason
  index: number
  isRead: boolean
  onOpen: () => void
}

// Gentle rotation + spacing variety so the grid reads like a gallery wall.
const tilt = ['-rotate-1', 'rotate-1', 'rotate-0', 'rotate-1', '-rotate-1', 'rotate-0', 'rotate-1']

export default function ReasonCard({ reason, index, isRead, onOpen }: ReasonCardProps) {
  return (
    <button
      onClick={onOpen}
      aria-label={`Reason ${index + 1}: ${reason.title}`}
      className={`group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-3xl border p-6 text-left transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-34px_rgba(43,37,33,0.55)] sm:p-7 ${
        tilt[index % tilt.length]
      } hover:rotate-0 ${
        isRead
          ? 'border-rose/50 bg-cream-deep'
          : 'border-rose-soft/50 bg-cream-deep/50 hover:border-rose-soft'
      }`}
    >
      {/* soft corner glow on hover */}
      <span className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full bg-rose-tint opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between">
        <span
          className={`font-display text-4xl italic transition-colors duration-500 ${
            isRead ? 'text-rose-deep' : 'text-rose-soft group-hover:text-rose'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        {isRead && (
          <span className="text-rose-deep" aria-label="Read">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21s-7.5-4.9-10-9.5C.5 8 2 4.5 5.3 4.5c2 0 3.3 1.2 4.7 3 1.4-1.8 2.7-3 4.7-3C18 4.5 19.5 8 22 11.5 19.5 16.1 12 21 12 21z" />
            </svg>
          </span>
        )}
      </div>

      <div className="relative">
        <h3 className="font-display text-xl font-medium leading-snug text-charcoal sm:text-2xl">
          {reason.title}
        </h3>
        <span className="mt-3 inline-flex items-center gap-1.5 font-sans text-[0.7rem] uppercase tracking-[0.2em] text-muted transition-colors duration-300 group-hover:text-rose-deep">
          {isRead ? 'Read again' : 'Open'}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </button>
  )
}
