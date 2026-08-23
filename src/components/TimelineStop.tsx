import type { Stop } from '../data/content'

interface TimelineStopProps {
  stop: Stop
  index: number
  active: boolean
  last: boolean
  onActivate: () => void
}

export default function TimelineStop({ stop, index, active, last, onActivate }: TimelineStopProps) {
  return (
    <button
      onClick={onActivate}
      onMouseEnter={onActivate}
      className="relative flex w-full gap-5 text-left focus:outline-none"
    >
      {/* rail + node */}
      <div className="relative flex flex-col items-center">
        <span
          className={`z-10 flex size-9 shrink-0 items-center justify-center rounded-full border-2 font-sans text-sm font-semibold transition-all duration-300 ${
            active
              ? 'border-rose-deep bg-rose-deep text-cream'
              : 'border-rose-soft bg-cream text-rose-deep'
          }`}
        >
          {index + 1}
        </span>
        {!last && <span className="w-0.5 flex-1 bg-rose-soft/60" />}
      </div>

      <div
        className={`mb-6 flex-1 rounded-2xl border px-5 py-4 transition-all duration-300 ${
          active
            ? 'border-rose bg-cream-deep shadow-[0_18px_44px_-30px_rgba(43,37,33,0.5)]'
            : 'border-transparent bg-transparent hover:border-rose-soft/60'
        }`}
      >
        <div className="flex items-center justify-between">
          <p className="font-sans text-[0.65rem] uppercase tracking-[0.25em] text-rose-deep">
            {stop.time}
          </p>
          {stop.tag && (
            <span
              className={`rounded-full px-2 py-0.5 font-sans text-[0.62rem] font-medium tracking-wide ${
                stop.tag.includes('SM Seaside')
                  ? 'bg-rose-tint text-rose-deep border border-rose-soft'
                  : 'bg-cream-deep text-muted'
              }`}
            >
              {stop.tag}
            </span>
          )}
        </div>
        <h4 className="mt-1 font-display text-xl font-medium text-charcoal flex items-center gap-1.5">
          {stop.icon && <span className="text-base">{stop.icon}</span>}
          <span>{stop.name}</span>
        </h4>
        <p className="mt-1 font-sans text-sm leading-relaxed text-muted">{stop.note}</p>
      </div>
    </button>
  )
}
